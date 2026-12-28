# Builds published and working-paper records, then generates program and paper pages.
# Canonical sources stay in papers.bib, publications.yml, research.yml, working.yml, and _wip/.
require "uri"
require "yaml"

module Jekyll
  class SiteRecords < Generator
    priority :low

    PROGRAMS = {
      "rules" => { "title" => "Democracy’s Rules", "slug" => "democracys-rules", "area" => "Making Decisions Together" },
      "power" => { "title" => "Power, Contested", "slug" => "power-contested", "area" => "Making Decisions Together" },
      "truth" => { "title" => "Truth, Mediated", "slug" => "truth-mediated", "area" => "Making Sense of Politics" },
      "justice" => { "title" => "The Scope of Justice", "slug" => "scope-of-justice", "area" => "Making Sense of Politics" }
    }.freeze

    def generate(site)
      bibliography = load_bibliography(site)
      publications = site.data["publications"] || {}
      research = site.data["research"] || {}
      working = site.data["working"] || {}
      assignments = index(publications["papers"], "key")

      published = bibliography.filter_map do |entry|
        next unless entry.is_a?(BibTeX::Entry)

        published_record(entry, assignments[entry.key.to_s] || {})
      end
      published.sort_by! { |paper| [-paper["year"].to_i, paper["title"]] }
      published.each do |paper|
        paper["plain"] = (site.data["paper_pages"] || {})[paper["slug"]]
        reader_question = paper.dig("plain", "question").to_s
        paper["question"] = reader_question unless reader_question.empty?
      end

      wip = Array(working["papers"]).map { |item| working_record(site, item) }

      site.data["published"] = published
      site.data["wip_records"] = wip
      site.data["program_pages"] = build_programs(research, published, wip)

      published.each { |paper| add_page(site, "papers", paper["slug"], "paper", paper) }
      wip.each { |paper| add_page(site, "papers", paper["slug"], "paper", paper) }
      site.data["program_pages"].each { |program| add_page(site, "research", program["slug"], "program", program) }
    end

    private

    def published_record(entry, assignment)
      key = entry.key.to_s
      program = assignment["program"].to_s
      secondary = assignment["secondary"].to_s
      slug = slugify(key)
      journal = plain(entry[:journal])
      year = plain(entry.year)
      {
        "kind" => "published",
        "key" => key,
        "slug" => slug,
        "url" => "/papers/#{slug}/",
        "title" => plain(entry.title),
        "short_title" => presence(plain(entry[:shorttitle])) || plain(entry.title),
        "authors" => authors(entry),
        "year" => year,
        "journal" => journal,
        "cite" => cite(entry),
        "citation" => published_citation(entry),
        "abstract" => plain(entry[:abstract]),
        "publisher_url" => plain(entry[:html]),
        "pdf" => existing_pdf(plain(entry[:pdf])),
        "program" => program,
        "program_title" => PROGRAMS.dig(program, "title").to_s,
        "program_url" => program_url(program),
        "secondary" => secondary,
        "secondary_title" => PROGRAMS.dig(secondary, "title").to_s,
        "status_line" => [year, journal].reject(&:empty?).join(" · "),
        "program_line" => [year, journal].reject(&:empty?).join(" · "),
        "question" => first_sentence(plain(entry[:abstract])),
        "plain" => nil
      }
    end

    def working_record(site, item)
      front = load_wip(site, item["file"])
      slug = item["slug"].to_s
      program = item["program"].to_s
      pdf = existing_pdf(front["pdf"])
      status = item["status"].to_s
      status = front["status"].to_s if status.empty?
      date = front["manuscript_date"].to_s
      {
        "kind" => "working",
        "key" => slug,
        "slug" => slug,
        "url" => "/papers/#{slug}/",
        "title" => curly(item["title"].to_s),
        "short_title" => curly(item["short_title"].to_s.empty? ? item["title"].to_s : item["short_title"].to_s),
        "authors" => curly(authors_from_wip(front, item["with"])),
        "year" => date[0, 4],
        "journal" => "",
        "cite" => "",
        "citation" => working_citation(front, item, date),
        "abstract" => curly(front["abstract"].to_s),
        "publisher_url" => "",
        "pdf" => pdf,
        "program" => program,
        "program_title" => PROGRAMS.dig(program, "title").to_s,
        "program_url" => program_url(program),
        "secondary" => "",
        "secondary_title" => "",
        "status_line" => working_status(status, date),
        "program_line" => [date[0, 4], "working paper"].reject(&:empty?).join(" · "),
        "draft_date" => format_month(date),
        "question" => curly(item["question"].to_s),
        "summary" => curly(item["summary"].to_s),
        "with" => item["with"].to_s,
        "plain" => (site.data["paper_pages"] || {})[slug]
      }
    end

    def build_programs(research, published, wip)
      programs = []
      Array(research["umbrellas"]).each do |umbrella|
        Array(umbrella["programs"]).each do |program|
          id = program["id"].to_s
          meta = PROGRAMS[id] || {}
          cited = cited_papers(program, published, wip)
          listed = listed_papers(id, published, wip)
          programs << {
            "id" => id,
            "slug" => meta["slug"],
            "title" => curly(program["title"].to_s),
            "area" => curly(umbrella["title"].to_s),
            "question" => curly(program["question"].to_s),
            "take" => curly(program["take"].to_s),
            "paragraphs" => essay_paragraphs(program),
            "cited" => cited,
            "listed" => listed,
            "url" => "/research/#{meta["slug"]}/"
          }
        end
      end
      programs
    end

    def cited_papers(program, published, wip)
      Array(program["papers"]).map do |paper|
        if paper["wip"]
          match = find_wip(wip, paper["title"].to_s)
          next unless match

          match.merge("n" => paper["n"].to_s, "venue" => match["program_line"])
        else
          match = published.find { |item| item["key"] == paper["key"].to_s }
          next unless match

          match.merge("n" => paper["n"].to_s, "venue" => match["program_line"])
        end
      end.compact
    end

    def listed_papers(program_id, published, wip)
      pubs = published.select { |paper| paper["program"] == program_id || paper["secondary"] == program_id }
      works = wip.select { |paper| paper["program"] == program_id }
      undated, dated = works.partition { |paper| paper["year"].to_s.empty? }
      undated.sort_by! { |paper| paper["title"].to_s.downcase }
      dated.sort_by! { |paper| [-paper["year"].to_i, paper["title"].to_s.downcase] }
      undated + dated + pubs
    end

    def essay_paragraphs(program)
      Array(program["paragraphs"]).map do |segments|
        Array(segments).map do |segment|
          {
            "text" => curly(segment["text"].to_s),
            "cites" => segment["cites"].to_s.split(",").map(&:strip).reject(&:empty?)
          }
        end
      end
    end

    def find_wip(wip, title)
      needle = normalize(title)
      wip.find do |paper|
        [paper["title"], paper["short_title"]].any? { |value| normalize(value).include?(needle) || needle.include?(normalize(value)) }
      end
    end

    def add_page(site, dir, slug, layout, record)
      page = PageWithoutAFile.new(site, site.source, dir, "#{slug}.html")
      page.content = ""
      page.data["layout"] = layout
      page.data["title"] = record["title"] || record["title"]
      page.data["heading"] = record["title"]
      page.data["description"] = record["question"].to_s
      page.data["permalink"] = record["url"]
      page.data["record"] = record
      page.data["nav_section"] = dir == "research" ? "research" : "publications"
      site.pages << page
    end

    def load_bibliography(site)
      BibTeX.open(File.join(site.source, "_bibliography", "papers.bib"))
    end

    def load_wip(site, filename)
      return {} if filename.to_s.empty?

      path = File.join(site.source, "_wip", filename)
      return {} unless File.exist?(path)

      text = File.read(path)
      return {} unless text.start_with?("---")

      yaml = text.split("---", 3)[1]
      YAML.safe_load(yaml, permitted_classes: [Date, Time]) || {}
    rescue StandardError
      {}
    end

    def existing_pdf(path)
      return "" if path.to_s.empty?

      relative = path.sub(%r{\A/}, "")
      File.exist?(File.join(Dir.pwd, relative)) || File.exist?(relative) ? path : ""
    end

    def authors(entry)
      return "" unless entry.author

      join_names(entry.author.map { |name| person(name) }.reject(&:empty?))
    end

    def authors_from_wip(front, with)
      join_names(wip_names(front, with))
    end

    def wip_names(front, with)
      names = Array(front["authors"]).map(&:to_s).reject(&:empty?)
      if names.empty?
        extra = with.to_s.split(/\s*(?:,| and )\s*/).reject(&:empty?)
        names = ["Jonathan Woon"] + extra
      end
      names
    end

    def join_names(names)
      return "" if names.empty?
      return names.first if names.length == 1
      return names.join(" and ") if names.length == 2

      "#{names[0..-2].join(", ")}, and #{names.last}"
    end

    def person(name)
      [name.first, name.prefix, name.last, name.suffix].map { |part| plain(part) }.reject(&:empty?).join(" ")
    end

    def cite(entry)
      journal = plain(entry[:journal])
      volume = plain(entry[:volume])
      number = plain(entry[:number])
      number = plain(entry[:issue]) if number.empty?
      volume = number.empty? ? volume : "#{volume}(#{number})" unless volume.empty?
      [journal, volume].reject(&:empty?).join(" · ")
    end

    def published_citation(entry)
      citation_sentence([cite_authors(entry), plain(entry.year), quoted_title(plain(entry.title)), journal_citation(entry)])
    end

    def working_citation(front, item, date)
      names = wip_names(front, item["with"])
      names[0] = invert_display_name(names[0]) unless names.empty?
      year = date.to_s[0, 4]
      title = curly(item["title"].to_s)
      unpublished = "Unpublished manuscript"
      modified = format_full_date(date)
      unpublished = "#{unpublished}, #{modified}" unless modified.empty?
      citation_sentence([join_cite_names(names), year, quoted_title(title), unpublished])
    end

    def cite_authors(entry)
      return "" unless entry.author

      names = entry.author.map { |name| cite_person(name) }.reject(&:empty?)
      return "" if names.empty?

      names[0] = invert_cite_person(entry.author.first)
      join_cite_names(names)
    end

    def join_cite_names(names)
      return "" if names.empty?
      return names.first if names.length == 1

      "#{names[0..-2].join(", ")}, and #{names.last}"
    end

    def citation_sentence(parts)
      authors, year, title, venue = parts
      head = [authors, year].reject(&:empty?).join(". ")
      head = "#{head}." unless head.empty?
      text = [head, title, venue].reject(&:empty?).join(" ")
      text.end_with?(".", "?", "!") ? text : "#{text}."
    end

    def cite_person(name)
      person(name)
    end

    def invert_cite_person(name)
      given = [name.first, name.prefix].map { |part| plain(part) }.reject(&:empty?).join(" ")
      family = [name.last, name.suffix].map { |part| plain(part) }.reject(&:empty?).join(" ")
      return person(name) if family.empty? || given.empty?

      "#{family}, #{given}"
    end

    def invert_display_name(name)
      parts = name.to_s.split
      return name.to_s if parts.length < 2

      "#{parts.last}, #{parts[0..-2].join(" ")}"
    end

    def quoted_title(title)
      text = title.to_s.strip
      return "" if text.empty?

      return "“#{text}”" if text.end_with?("?", "!")

      "“#{text}.”"
    end

    def journal_citation(entry)
      journal = plain(entry[:journal])
      volume = plain(entry[:volume])
      number = plain(entry[:number])
      number = plain(entry[:issue]) if number.empty?
      pages = plain(entry[:pages]).gsub(/(\d)-(\d)/, '\1–\2')
      venue = journal
      venue = "#{venue} #{volume}" unless volume.empty?
      venue = "#{venue}(#{number})" unless number.empty? || volume.empty?
      venue = "#{venue}: #{pages}" unless pages.empty? || volume.empty?
      venue
    end

    def working_status(status, date)
      label = status.to_s.empty? ? "Working paper" : status.sub(/\A./, &:upcase)
      month = format_month(date)
      month.empty? ? label : "#{label} · #{month}"
    end

    def format_month(date)
      return "" if date.to_s.empty?

      Date.parse(date).strftime("%B %Y")
    rescue ArgumentError
      ""
    end

    def format_full_date(date)
      return "" if date.to_s.empty?

      Date.parse(date).strftime("%B %-d, %Y")
    rescue ArgumentError
      ""
    end

    def first_sentence(text)
      text.to_s.split(/(?<=[.!?])\s+/).first.to_s
    end

    def program_url(id)
      slug = PROGRAMS.dig(id, "slug")
      slug ? "/research/#{slug}/" : "/research/"
    end

    def slugify(value)
      value.to_s.downcase.gsub(/[^a-z0-9]+/, "-").gsub(/\A-|-\z/, "")
    end

    def normalize(value)
      value.to_s.downcase.gsub(/[^a-z0-9]+/, " ").strip
    end

    def index(list, field)
      Array(list).each_with_object({}) { |item, out| out[item[field].to_s] = item }
    end

    def presence(value)
      value.to_s.empty? ? nil : value
    end

    def plain(value)
      return "" if value.nil?

      curly(value.to_s.gsub(/\\&/, "&").gsub(/[{}]/, "").gsub(/\s+/, " ").strip)
    end

    def curly(text)
      value = text.to_s
      value = value.gsub(/(?<=\p{L})'(?=\p{L}|\z|[^\p{L}])/, "’")
      opening = true
      value.chars.map do |char|
        next char unless char == '"'

        mark = opening ? "“" : "”"
        opening = !opening
        mark
      end.join
    end
  end
end
