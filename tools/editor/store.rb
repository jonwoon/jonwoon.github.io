# Local content store for the site editor.
# Reads and writes the existing Jekyll sources. Does not invent a second record.
require "yaml"
require "date"
require "fileutils"
require_relative "yaml_patch"
require_relative "history"
require_relative "markdown"
require_relative "essay"

module EditorStore
  ROOT = File.expand_path("../..", __dir__)
  PROGRAMS = {
    "rules" => "Democracy’s Rules",
    "power" => "Power, Contested",
    "truth" => "Truth, Mediated",
    "justice" => "The Scope of Justice"
  }.freeze
  TEMPLATED_ABSTRACT = "the quality of information transmission is affected by the number of senders"

  module_function

  def state
    published = published_papers
    working = working_papers
    {
      "programs" => PROGRAMS,
      "published" => published,
      "working" => working,
      "inventory" => published + working,
      "pages" => pages,
      "program_pages" => program_pages
    }
  end

  def published_papers
    assignments = index(load_yaml("_data/publications.yml")["papers"], "key")
    plains = load_yaml("_data/paper_pages.yml")
    parse_bib.each_with_index.map do |entry, order|
      assignment = assignments[entry["key"]] || {}
      abstract = entry["abstract"].to_s
      slug = slugify(entry["key"])
      plain = plains[slug]
      {
        "id" => entry["key"],
        "kind" => "published",
        "key" => entry["key"],
        "slug" => slug,
        "title" => entry["title"].to_s,
        "short_title" => entry["shorttitle"].to_s,
        "authors" => entry["author"].to_s,
        "year" => entry["year"].to_s,
        "journal" => entry["journal"].to_s,
        "question" => plain ? plain["question"].to_s : "",
        "abstract" => abstract,
        "publisher_url" => entry["html"].to_s,
        "pdf" => entry["pdf"].to_s,
        "program" => assignment["program"].to_s,
        "secondary" => assignment["secondary"].to_s,
        "tags" => Array(assignment["tags"]),
        "inferred" => assignment["inferred"] == true,
        "plain" => plain,
        "order" => order,
        "flags" => published_flags(entry, assignment, abstract, plain)
      }
    end
  end

  def working_papers
    working = load_yaml("_data/working.yml")
    plains = load_yaml("_data/paper_pages.yml")
    Array(working["papers"]).map do |item|
      front = load_wip(item["file"])
      abstract = front["abstract"].to_s
      pdf = front["pdf"].to_s
      {
        "id" => item["slug"].to_s,
        "kind" => "working",
        "slug" => item["slug"].to_s,
        "file" => item["file"].to_s,
        "title" => item["title"].to_s,
        "short_title" => item["short_title"].to_s,
        "question" => item["question"].to_s,
        "summary" => item["summary"].to_s,
        "with" => item["with"].to_s,
        "status" => (item["status"] || front["status"]).to_s,
        "program" => item["program"].to_s,
        "abstract" => abstract,
        "pdf" => pdf,
        "pdf_public" => front["pdf_public"] == true,
        "plain" => plains[item["slug"].to_s],
        "flags" => working_flags(item, front, abstract, plains[item["slug"].to_s])
      }
    end
  end

  def pages
    home = load_yaml("_data/home.yml")
    bio = load_yaml("_data/bio.yml")
    research = load_yaml("_data/research.yml")
    working = load_yaml("_data/working.yml")
    writing = load_yaml("_data/writing.yml")
    {
      "home" => {
        "headline" => home["headline"].to_s,
        "lede" => home["lede"].to_s
      },
      "bio" => {
        "lede" => (page_front("_pages/bio.md")["lede_html"] || page_front("_pages/bio.md")["lede"]).to_s,
        "paragraphs" => Array(bio["paragraphs"]),
        "appointments" => bio["appointments"].to_s,
        "education" => bio["education"].to_s,
        "editorial" => bio["editorial"].to_s
      },
      "research" => {
        "lede" => research["lede"].to_s
      },
      "publications" => {},
      "working" => {
        "lede" => working["lede"].to_s,
        "why" => Array(working["why"]),
        "going" => Array(working["going"])
      },
      "writing" => {
        "lede" => page_front("_pages/writing.md")["lede"].to_s,
        "title" => writing["title"].to_s,
        "tagline" => writing["tagline"].to_s,
        "essays" => Array(writing["essays"])
      }
    }
  end

  def program_pages
    research = load_yaml("_data/research.yml")
    Array(research["umbrellas"]).flat_map do |umbrella|
      Array(umbrella["programs"]).map do |program|
        {
          "id" => program["id"].to_s,
          "title" => program["title"].to_s,
          "area" => umbrella["title"].to_s,
          "question" => program["question"].to_s,
          "take" => program["take"].to_s,
          "paragraphs" => Array(program["paragraphs"]).map do |segments|
            Array(segments).map { |segment| { "text" => segment["text"].to_s, "cites" => segment["cites"].to_s } }
          end,
          "essay" => Essay.format(program["paragraphs"]),
          "papers" => Array(program["papers"]).map { |paper| paper_ref(paper) }
        }
      end
    end
  end

  def save_published(key, payload)
    commit("Saved published paper #{key}") do
      update_bib(key, payload)
      patch_file("_data/publications.yml") do |text|
        YamlPatch.replace_record(text, "key", key) do |record|
          record = YamlPatch.replace_scalar_in(record, "program", payload["program"].to_s)
          record = if payload["secondary"].to_s.empty?
            YamlPatch.delete_scalar_in(record, "secondary")
          else
            YamlPatch.upsert_scalar_in(record, "secondary", payload["secondary"].to_s, after_key: "program")
          end
          record = YamlPatch.replace_flow_list_in(record, "tags", Array(payload["tags"]).map(&:to_s).reject(&:empty?))
          if payload["inferred"]
            YamlPatch.upsert_scalar_in(record, "inferred", "true", after_key: "program")
          else
            YamlPatch.delete_scalar_in(record, "inferred")
          end
        end
      end
      save_plain(slugify(key), payload["plain"]) if payload.key?("plain")
      published_papers.find { |item| item["key"] == key }
    end
  end

  def save_working(slug, payload)
    commit("Saved working paper #{slug}") do
      paper = load_yaml("_data/working.yml")["papers"].find { |item| item["slug"].to_s == slug }
      raise "Unknown working paper: #{slug}" unless paper

      filename = paper["file"].to_s
      if filename.empty? && needs_wip_file?(payload)
        filename = "#{slug}.md"
      end

      patch_file("_data/working.yml") do |text|
        YamlPatch.replace_record(text, "slug", slug) do |record|
          %w[title short_title question summary with status program].each do |field|
            next unless payload.key?(field)

            value = payload[field].to_s
            if %w[with summary].include?(field) && value.empty?
              record = YamlPatch.delete_scalar_in(record, field)
            else
              record = YamlPatch.upsert_scalar_in(record, field, value, after_key: "slug")
            end
          end
          record = YamlPatch.upsert_scalar_in(record, "file", filename, after_key: "slug") unless filename.empty?
          record
        end
      end
      write_wip(filename, payload.merge("title" => payload["title"] || paper["title"], "short_title" => payload["short_title"] || paper["short_title"], "status" => payload["status"] || paper["status"]), payload) unless filename.empty?
      save_plain(slug, payload["plain"]) if payload.key?("plain")
      working_papers.find { |item| item["slug"] == slug }
    end
  end

  def save_page(name, payload)
    commit("Saved #{name} page") do
      case name
      when "home"
        patch_scalars("_data/home.yml", "headline" => payload["headline"], "lede" => payload["lede"])
      when "bio"
        update_page_front("_pages/bio.md", "lede_html" => payload["lede"].to_s)
        patch_file("_data/bio.yml") do |text|
          text = YamlPatch.replace_scalar(text, "lede", payload["lede"].to_s)
          text = YamlPatch.replace_string_list(text, "paragraphs", Array(payload["paragraphs"]).map(&:to_s))
          text = YamlPatch.replace_scalar(text, "appointments", payload["appointments"].to_s)
          text = YamlPatch.replace_scalar(text, "education", payload["education"].to_s)
          YamlPatch.replace_scalar(text, "editorial", payload["editorial"].to_s)
        end
      when "research"
        update_page_front("_pages/research.md", "lede" => payload["lede"].to_s)
        patch_scalars("_data/research.yml", "lede" => payload["lede"])
      when "publications"
        nil
      when "working"
        update_page_front("_pages/current.md", "lede" => payload["lede"].to_s)
        patch_file("_data/working.yml") do |text|
          text = YamlPatch.replace_scalar(text, "lede", payload["lede"].to_s)
          text = YamlPatch.replace_string_list(text, "why", Array(payload["why"]).map(&:to_s))
          YamlPatch.replace_string_list(text, "going", Array(payload["going"]).map(&:to_s))
        end
      when "writing"
        update_page_front("_pages/writing.md", "lede" => payload["lede"].to_s)
        patch_file("_data/writing.yml") do |text|
          text = YamlPatch.replace_scalar(text, "title", payload["title"].to_s)
          text = YamlPatch.replace_scalar(text, "tagline", payload["tagline"].to_s)
          Array(payload["essays"]).each_with_index do |essay, index|
            text = patch_essay(text, index, essay)
          end
          text
        end
      else
        raise "Unknown page: #{name}"
      end
      pages[name]
    end
  end

  def save_program(id, payload)
    commit("Saved program #{id}") do
      patch_file("_data/research.yml") do |text|
        YamlPatch.replace_record(text, "id", id) do |record|
          record = YamlPatch.replace_scalar_in(record, "question", payload["question"].to_s)
          record = YamlPatch.replace_scalar_in(record, "take", payload["take"].to_s)
          current = program_pages.find { |item| item["id"] == id }
          essay = payload.key?("essay") ? payload["essay"].to_s : nil
          if essay
            bare = Essay.bare_cites(essay)
            raise "Put each citation on a highlighted span, such as {text}[3]. Unmarked citations: #{bare.join(" ")}" unless bare.empty?
            paragraphs = Essay.parse(essay)
          else
            paragraphs = Array(payload["paragraphs"]).map do |segments|
              Array(segments).map { |segment| { "text" => segment["text"].to_s, "cites" => segment["cites"].to_s } }
            end
          end
          papers = payload.key?("papers") ? normalize_papers(payload["papers"]) : current["papers"]
          missing = Essay.cited_numbers(Essay.format(paragraphs)) - papers.map { |paper| paper["n"] }
          raise "Choose a paper for #{missing.map { |n| "[#{n}]" }.join(", ")}" unless missing.empty?
          incoming_essay = essay || Essay.format(paragraphs)
          unless current && current["essay"] == incoming_essay
            record = YamlPatch.replace_block(record, "paragraphs", render_paragraphs(paragraphs, record))
          end
          unless current && current["papers"] == papers
            record = YamlPatch.replace_block(record, "papers", render_papers(papers, record))
          end
          record
        end
      end
      program_pages.find { |item| item["id"] == id }
    end
  end

  def export_markdown
    MarkdownCopy.export(state)
  end

  def import_markdown(text)
    parsed = MarkdownCopy.parse(text)
    validate_import(parsed)
    commit("Imported site copy") do
      @importing = true
      begin
        current_pages = pages
        %w[home bio research publications working writing].each do |name|
          payload = parsed["pages"][name]
          if name == "writing"
            current = current_pages["writing"]["essays"]
            payload = payload.merge(
              "essays" => Array(payload["essays"]).each_with_index.map do |essay, index|
                (current[index] || {}).merge(essay)
              end
            )
          end
          save_page(name, payload) unless same_copy?(current_pages[name], payload)
        end
        current_programs = program_pages
        parsed["programs"].each do |program|
          current = current_programs.find { |item| item["id"] == program["id"] }
          program = program.merge("papers" => current["papers"]) if program["papers"].nil?
          save_program(program["id"], program) unless same_copy?(slice_copy(current, %w[question take paragraphs papers]), slice_copy(program, %w[question take paragraphs papers]))
        end
        current_published = published_papers
        parsed["published"].each do |paper|
          current = current_published.find { |item| item["key"] == paper["key"] }
          fields = %w[title short_title abstract publisher_url pdf program secondary tags inferred]
          save_published(paper["key"], paper) unless same_copy?(slice_copy(current, fields), slice_copy(paper, fields))
        end
        current_working = working_papers
        parsed["working"].each do |paper|
          current = current_working.find { |item| item["slug"] == paper["slug"] }
          fields = %w[title short_title question summary with status program abstract pdf pdf_public]
          left = slice_copy(current, fields).merge("plain" => current["plain"] ? normalize_plain(current["plain"]) : nil)
          right = slice_copy(paper, fields).merge("plain" => paper["plain"] && !blank_plain?(paper["plain"]) ? normalize_plain(paper["plain"]) : nil)
          save_working(paper["slug"], paper) unless same_copy?(left, right)
        end
      ensure
        @importing = false
      end
      state
    end
  end

  def slice_copy(record, fields)
    fields.each_with_object({}) { |field, out| out[field] = record[field] }
  end

  def same_copy?(left, right)
    normalize_copy(left) == normalize_copy(right)
  end

  def normalize_copy(value)
    case value
    when Hash
      value.each_with_object({}) { |(key, item), out| out[key.to_s] = normalize_copy(item) }
    when Array
      value.map { |item| normalize_copy(item) }
    when TrueClass, FalseClass
      value
    else
      value.to_s
    end
  end

  def validate_import(parsed)
    %w[home bio research publications working writing].each do |name|
      raise "Import is missing the #{name} page" unless parsed["pages"][name]
    end
    program_pages.each do |program|
      raise "Import is missing program #{program["id"]}" unless parsed["programs"].any? { |item| item["id"] == program["id"] }
    end
    published_papers.each do |paper|
      raise "Import is missing published paper #{paper["key"]}" unless parsed["published"].any? { |item| item["key"] == paper["key"] }
    end
    working_papers.each do |paper|
      raise "Import is missing working paper #{paper["slug"]}" unless parsed["working"].any? { |item| item["slug"] == paper["slug"] }
    end
  end

  def undo_latest
    before_files = EditorHistory.capture
    before_state = comparable_state
    latest = EditorHistory.undo_latest
    change = EditorHistory.record("Undid #{latest["summary"]}", before_files, EditorHistory.capture, EditorHistory.field_changes(before_state, comparable_state))
    { "undone" => latest["id"], "change" => change, "state" => state }
  end

  def history
    EditorHistory.entries.map { |entry| entry.reject { |key, _| key == "diffs" } }
  end

  def history_entry(id)
    entry = EditorHistory.find(id)
    raise "Unknown history entry: #{id}" unless entry

    entry
  end

  def commit(summary)
    return yield if @importing

    before_files = EditorHistory.capture
    before_state = comparable_state
    record = yield
    change = EditorHistory.record(summary, before_files, EditorHistory.capture, EditorHistory.field_changes(before_state, comparable_state))
    { "record" => record, "change" => change }
  end

  def comparable_state
    current = state
    {
      "published" => current["published"],
      "working" => current["working"],
      "pages" => current["pages"],
      "program_pages" => current["program_pages"]
    }
  end

  def published_flags(entry, assignment, abstract, plain)
    flags = []
    flags << "missing abstract" if abstract.strip.empty?
    flags << "templated abstract" if abstract.include?(TEMPLATED_ABSTRACT)
    flags << "missing program" if assignment["program"].to_s.empty?
    flags << "unconfirmed program" if assignment["inferred"] == true
    flags << "missing plain language" if plain.nil? || Array(plain["about"]).empty?
    flags
  end

  def working_flags(item, front, abstract, plain)
    flags = []
    flags << "missing file" if item["file"].to_s.empty?
    flags << "missing abstract" if abstract.strip.empty?
    flags << "missing summary" if item["summary"].to_s.strip.empty?
    flags << "missing program" if item["program"].to_s.empty?
    flags << "missing plain language" if plain.nil? || plain.empty?
    flags << "pdf private" if front["pdf"].to_s != "" && front["pdf_public"] != true
    flags << "no pdf" if front["pdf"].to_s.empty?
    flags
  end

  def needs_wip_file?(payload)
    %w[abstract pdf].any? { |field| payload[field].to_s.strip != "" } || payload["pdf_public"] == true
  end

  def save_plain(slug, plain)
    return if plain.nil?

    current = load_yaml("_data/paper_pages.yml")[slug] || {}
    merged = normalize_plain(current)
    normalize_plain(plain).each { |key, value| merged[key] = value if plain.key?(key) }
    return if normalize_plain(current) == merged

    patch_file("_data/paper_pages.yml") do |text|
      if blank_plain?(merged)
        remove_mapping(text, slug)
      else
        upsert_mapping(text, slug, render_plain(slug, merged))
      end
    end
  end

  def blank_plain?(plain)
    normalize_plain(plain).values.all? { |value| value.respond_to?(:empty?) ? value.empty? : value.to_s.empty? }
  end

  def normalize_plain(plain)
    plain = {} if plain.nil?
    conducted = Array(plain["conducted"]).map do |step|
      if step.is_a?(Hash)
        { "title" => step["title"].to_s, "text" => step["text"].to_s }
      else
        step.to_s
      end
    end
    conducted.reject! { |step| step.is_a?(Hash) ? step["title"].empty? && step["text"].empty? : step.strip.empty? }
    results = plain["results"]
    results = results.is_a?(Array) ? results.map(&:to_s).reject(&:empty?) : results.to_s
    {
      "question" => plain["question"].to_s,
      "epigraph" => plain["epigraph"].to_s,
      "epigraph_source" => plain["epigraph_source"].to_s,
      "about_heading" => plain["about_heading"].to_s,
      "results_heading" => plain["results_heading"].to_s,
      "conducted_heading" => plain["conducted_heading"].to_s,
      "about" => Array(plain["about"]).map(&:to_s).reject(&:empty?),
      "results" => results,
      "conducted" => conducted,
      "conducted_note" => plain["conducted_note"].to_s,
      "figure" => plain["figure"].to_s,
      "related" => Array(plain["related"]).map(&:to_s).reject(&:empty?),
      "try_it" => plain["try_it"].to_s
    }
  end

  def slugify(value)
    value.to_s.downcase.gsub(/[^a-z0-9]+/, "-").gsub(/\A-|-\z/, "")
  end

  def update_bib(key, payload)
    path = abs("_bibliography/papers.bib")
    text = File.read(path)
    entry = find_bib_entry(text, key)
    raise "Unknown bibliography key: #{key}" unless entry

    updated = entry[:text]
    current = bib_fields(entry[:text])
    { "title" => "title", "short_title" => "shorttitle", "abstract" => "abstract", "publisher_url" => "html", "pdf" => "pdf" }.each do |from, field|
      next unless payload.key?(from)
      next if current[field].to_s == payload[from].to_s

      updated = set_bib_field(updated, field, payload[from].to_s)
    end
    write_source("_bibliography/papers.bib", text[0...entry[:start]] + updated + text[entry[:finish]..])
  end

  def parse_bib
    text = File.read(abs("_bibliography/papers.bib"))
    entries = []
    text.scan(/@\w+\{([^,]+),/) do
      key = Regexp.last_match(1).strip
      found = find_bib_entry(text, key)
      next unless found

      entries << bib_fields(found[:text]).merge("key" => key)
    end
    entries
  end

  def find_bib_entry(text, key)
    start = text.index(/@\w+\{#{Regexp.escape(key)}\s*,/)
    return nil unless start

    finish = start
    depth = 0
    started = false
    text[start..].each_char.with_index do |char, index|
      if char == "{"
        depth += 1
        started = true
      elsif char == "}"
        depth -= 1
        if started && depth.zero?
          finish = start + index + 1
          break
        end
      end
    end
    { start: start, finish: finish, text: text[start...finish] }
  end

  def bib_fields(entry)
    fields = {}
    entry.scan(/(\w+)\s*=\s*(\{(?:[^{}]|\{[^{}]*\})*\}|"[^"]*")/m) do |name, raw|
      fields[name.downcase] = unwrap_bib(raw)
    end
    fields
  end

  def unwrap_bib(raw)
    value = raw.to_s.strip
    value = value[1..-2] if (value.start_with?("{") && value.end_with?("}")) || (value.start_with?('"') && value.end_with?('"'))
    value.gsub(/\\&/, "&").gsub(/[{}]/, "").gsub(/\s+/, " ").strip
  end

  def set_bib_field(entry, field, value)
    pattern = /#{Regexp.escape(field)}\s*=\s*(\{(?:[^{}]|\{[^{}]*\})*\}|"[^"]*")/m
    rendered = "#{field} = {#{escape_bib(value)}}"
    if entry.match?(pattern)
      entry.sub(pattern, rendered)
    elsif value.strip.empty?
      entry
    else
      entry.sub(/\n\}\s*\z/, ",\n#{rendered}\n}")
    end
  end

  def escape_bib(value)
    value.to_s.gsub("\\", "\\\\").gsub("{", "\\{").gsub("}", "\\}")
  end

  def load_wip(filename)
    return {} if filename.to_s.empty?

    path = abs("_wip/#{filename}")
    return {} unless File.exist?(path)

    text = File.read(path)
    return {} unless text.start_with?("---")

    YAML.safe_load(text.split("---", 3)[1], permitted_classes: [Date, Time]) || {}
  rescue StandardError
    {}
  end

  def write_wip(filename, paper, payload)
    relative = "_wip/#{filename}"
    path = abs(relative)
    unless File.exist?(path)
      front = {
        "layout" => "page",
        "title" => paper["title"].to_s,
        "short_title" => paper["short_title"].to_s,
        "status" => paper["status"].to_s
      }
      front["abstract"] = payload["abstract"].to_s if payload.key?("abstract")
      front["pdf"] = payload["pdf"].to_s if payload.key?("pdf")
      front["pdf_public"] = payload["pdf_public"] == true if payload.key?("pdf_public")
      write_source(relative, "---\n#{dump_yaml(front)}---\n")
      return
    end

    text = File.read(path)
    parts = text.split("---", 3)
    raise "No front matter in #{relative}" unless parts.length >= 3

    front = parts[1]
    if front.lines.any? { |line| YamlPatch.key_line?(line, "full_title") }
      front = YamlPatch.replace_scalar(front, "full_title", paper["title"].to_s)
    elsif front.lines.any? { |line| YamlPatch.key_line?(line, "title") }
      front = YamlPatch.replace_scalar(front, "title", paper["title"].to_s)
    end
    front = YamlPatch.replace_scalar(front, "short_title", paper["short_title"].to_s) if front.lines.any? { |line| YamlPatch.key_line?(line, "short_title") }
    front = YamlPatch.upsert_scalar_in(front, "status", paper["status"].to_s)
    front = YamlPatch.upsert_scalar_in(front, "abstract", payload["abstract"].to_s) if payload.key?("abstract")
    front = YamlPatch.upsert_scalar_in(front, "pdf", payload["pdf"].to_s) if payload.key?("pdf")
    if payload.key?("pdf_public")
      front = YamlPatch.upsert_scalar_in(front, "pdf_public", payload["pdf_public"] == true ? "true" : "false")
    end
    write_source(relative, "---#{front}---#{parts[2]}")
  end

  def page_front(relative)
    text = File.read(abs(relative))
    return {} unless text.start_with?("---")

    YAML.safe_load(text.split("---", 3)[1], permitted_classes: [Date, Time]) || {}
  end

  def update_page_front(relative, changes)
    text = File.read(abs(relative))
    parts = text.split("---", 3)
    raise "No front matter in #{relative}" unless parts.length >= 3

    front = parts[1]
    changes.each { |key, value| front = YamlPatch.replace_scalar(front, key, value.to_s) }
    write_source(relative, "---#{front}---#{parts[2]}")
  end

  def load_yaml(relative)
    load_yaml_file(relative)[1]
  end

  def load_yaml_file(relative)
    text = File.read(abs(relative))
    header, body = split_yaml(text)
    data = YAML.safe_load(body, permitted_classes: [Date, Time]) || {}
    [header, data]
  end

  def patch_file(relative)
    text = File.read(abs(relative))
    write_source(relative, yield(text))
  end

  def patch_scalars(relative, values)
    patch_file(relative) do |text|
      values.each { |key, value| text = YamlPatch.replace_scalar(text, key, value.to_s) }
      text
    end
  end

  def write_source(relative, text)
    path = abs(relative)
    return if File.exist?(path) && File.read(path) == text

    File.write(path, text)
  end

  def patch_essay(text, index, essay)
    lines = text.lines
    start = lines.index { |line| YamlPatch.key_line?(line, "essays") }
    raise "Could not find essays" unless start

    found = -1
    item_start = nil
    lines.each_with_index do |line, line_index|
      next if line_index <= start
      next unless line.match?(/\A\s*-\s+title:/)

      found += 1
      if found == index
        item_start = line_index
        break
      end
    end
    raise "Could not find essay #{index + 1}" unless item_start

    item_finish = item_start + 1
    indent = lines[item_start][/\A */].length
    while item_finish < lines.length
      line = lines[item_finish]
      break if line.match?(/\A\s*-\s+title:/) && line[/\A */].length <= indent
      break if !line.strip.empty? && line[/\A */].length < indent
      item_finish += 1
    end
    item = lines[item_start...item_finish].join
    %w[title sub date url image].each do |field|
      next unless essay.key?(field)

      item = YamlPatch.upsert_scalar_in(item, field, essay[field].to_s, after_key: "title")
    end
    lines[item_start...item_finish] = [item.end_with?("\n") ? item : "#{item}\n"]
    lines.join
  end

  def paper_ref(paper)
    {
      "n" => paper["n"].to_s,
      "key" => paper["key"].to_s,
      "title" => paper["title"].to_s,
      "wip" => paper["wip"] == true
    }
  end

  def normalize_papers(papers)
    Array(papers).map { |paper| paper_ref(paper) }
      .reject { |paper| paper["n"].empty? || (paper["key"].empty? && paper["title"].empty?) }
      .sort_by { |paper| paper["n"].to_i }
  end

  def render_papers(papers, record)
    indent = record.lines.find { |line| YamlPatch.key_line?(line, "papers") }[/\A */]
    out = +"#{indent}papers:\n"
    papers.each do |paper|
      out << "#{indent}- \"n\": #{YamlPatch.format_scalar(paper["n"])}\n"
      if paper["wip"]
        out << "#{indent}  title: #{YamlPatch.format_scalar(paper["title"])}\n"
        out << "#{indent}  wip: true\n"
      else
        out << "#{indent}  key: #{YamlPatch.format_scalar(paper["key"])}\n"
      end
    end
    out
  end

  def render_paragraphs(paragraphs, record)
    indent = record.lines.find { |line| YamlPatch.key_line?(line, "paragraphs") }[/\A */]
    out = +"#{indent}paragraphs:\n"
    paragraphs.each do |segments|
      segments.each_with_index do |segment, index|
        prefix = index.zero? ? "#{indent}- - " : "#{indent}  - "
        out << "#{prefix}text: #{YamlPatch.format_scalar(segment["text"])}\n"
        out << "#{indent}    cites: #{YamlPatch.format_scalar(segment["cites"])}\n"
      end
    end
    out
  end

  def render_plain(slug, plain)
    out = +"#{slug}:\n"
    %w[question epigraph epigraph_source about_heading results_heading conducted_heading figure conducted_note try_it].each do |key|
      value = plain[key].to_s
      next if value.empty?

      out << "  #{key}: #{YamlPatch.format_scalar(value)}\n"
    end
    if Array(plain["about"]).any?
      out << "  about:\n"
      Array(plain["about"]).each { |item| out << "    - #{YamlPatch.format_scalar(item)}\n" }
    end
    results = plain["results"]
    if results.is_a?(Array) && results.any?
      out << "  results:\n"
      results.each { |item| out << "    - #{YamlPatch.format_scalar(item)}\n" }
    elsif results.to_s != ""
      out << "  results: #{YamlPatch.format_scalar(results)}\n"
    end
    conducted = Array(plain["conducted"])
    if conducted.any?
      out << "  conducted:\n"
      if conducted.first.is_a?(Hash)
        conducted.each do |step|
          out << "    - title: #{YamlPatch.format_scalar(step["title"])}\n"
          out << "      text: #{YamlPatch.format_scalar(step["text"])}\n"
        end
      else
        conducted.each { |item| out << "    - #{YamlPatch.format_scalar(item)}\n" }
      end
    end
    related = Array(plain["related"]).reject(&:empty?)
    if related.any?
      out << "  related:\n"
      related.each { |item| out << "    - #{item}\n" }
    end
    out
  end

  def upsert_mapping(text, key, rendered)
    if text.lines.any? { |line| YamlPatch.key_line?(line, key) && line[/\A */].empty? }
      start, finish = YamlPatch.mapping_range(text, key)
      lines = text.lines
      lines[start...finish] = [rendered.end_with?("\n") ? rendered : "#{rendered}\n"]
      lines.join
    else
      text.end_with?("\n") ? text + rendered : "#{text}\n#{rendered}"
    end
  end

  def remove_mapping(text, key)
    return text unless text.lines.any? { |line| YamlPatch.key_line?(line, key) && line[/\A */].empty? }

    start, finish = YamlPatch.mapping_range(text, key)
    lines = text.lines
    lines[start...finish] = []
    lines.join
  end

  def split_yaml(text)
    if text =~ /\A((?:\#[^\n]*\n|\s*\n)*)---\s*\n(.*)\z/m
      [Regexp.last_match(1) + "---\n", Regexp.last_match(2)]
    elsif text =~ /\A((?:\#[^\n]*\n|\s*\n)+)(.*)\z/m
      [Regexp.last_match(1), Regexp.last_match(2)]
    else
      ["", text]
    end
  end

  def dump_yaml(data)
    YAML.dump(data).sub(/\A---\n/, "---\n")
  end

  def index(list, field)
    Array(list).each_with_object({}) { |item, out| out[item[field].to_s] = item }
  end

  def abs(relative)
    path = File.expand_path(relative, ROOT)
    raise "Path escapes the site: #{relative}" unless path.start_with?(ROOT)

    path
  end
end
