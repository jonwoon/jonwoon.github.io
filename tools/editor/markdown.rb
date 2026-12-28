# One Markdown file for all editable site copy.
require_relative "essay"

module MarkdownCopy
  module_function

  def export(state)
    out = +"# Jonathan Woon site copy\n\n"
    out << "Edit the text under each heading. Keep the headings and the `id:` lines.\n"
    out << "Then import this file in the site editor.\n"
    out << "For program essays, use a blank line between paragraphs and mark a highlighted citation as {text}[3].\n\n"
    out << export_pages(state["pages"])
    out << export_programs(state["program_pages"])
    out << export_published(state["published"])
    out << export_working(state["working"])
    out
  end

  def parse(text)
    sections = split_sections(text.to_s.dup.force_encoding("UTF-8").gsub("\r\n", "\n"))
    {
      "pages" => parse_pages(sections),
      "programs" => parse_programs(sections),
      "published" => parse_published(sections),
      "working" => parse_working(sections)
    }
  end

  def export_pages(pages)
    out = +"## Pages\n\n"
    out << section("Home", "pages.home", [
      ["Headline", pages["home"]["headline"]],
      ["Lede", pages["home"]["lede"]]
    ])
    out << section("Bio", "pages.bio", [
      ["Lede", pages["bio"]["lede"]],
      ["Paragraphs", Array(pages["bio"]["paragraphs"]).join("\n\n")],
      ["Appointments", pages["bio"]["appointments"]],
      ["Education", pages["bio"]["education"]],
      ["Editorial", pages["bio"]["editorial"]]
    ])
    out << section("Research", "pages.research", [
      ["Lede", pages["research"]["lede"]]
    ])
    out << section("Publications", "pages.publications", [])
    out << section("Work in progress", "pages.working", [
      ["Lede", pages["working"]["lede"]],
      ["Why this direction", Array(pages["working"]["why"]).join("\n\n")],
      ["Where it's going", Array(pages["working"]["going"]).join("\n\n")]
    ])
    writing = pages["writing"]
    fields = [
      ["Lede", writing["lede"]],
      ["Title", writing["title"]],
      ["Tagline", writing["tagline"]]
    ]
    Array(writing["essays"]).each_with_index do |essay, index|
      fields << ["Essay #{index + 1} title", essay["title"]]
      fields << ["Essay #{index + 1} subtitle", essay["sub"]]
      fields << ["Essay #{index + 1} date", essay["date"]]
      fields << ["Essay #{index + 1} URL", essay["url"]]
    end
    out << section("Writing", "pages.writing", fields)
    out
  end

  def export_programs(programs)
    out = +"## Programs\n\n"
    programs.each do |program|
      out << "### #{program["title"]}\n"
      out << "id: program.#{program["id"]}\n\n"
      out << field("Question", program["question"])
      out << field("Take", program["take"])
      out << "#### Essay\n\n#{program["essay"] || Essay.format(program["paragraphs"])}\n\n"
      out << "#### Papers\n\n"
      Array(program["papers"]).each do |paper|
        label = paper["wip"] ? "wip:#{paper["title"]}" : paper["key"]
        out << "#{paper["n"]}: #{label}\n"
      end
      out << "\n"
    end
    out
  end

  def export_published(papers)
    out = +"## Published papers\n\n"
    papers.each do |paper|
      out << section(paper["title"], "published.#{paper["key"]}", [
        ["Title", paper["title"]],
        ["Short title", paper["short_title"]],
        ["Abstract", paper["abstract"]],
        ["Publisher URL", paper["publisher_url"]],
        ["PDF path", paper["pdf"]],
        ["Program", paper["program"]],
        ["Secondary program", paper["secondary"]],
        ["Tags", Array(paper["tags"]).join(", ")],
        ["Program still needs confirmation", paper["inferred"] ? "yes" : "no"]
      ] + plain_fields(paper["plain"] || {}))
    end
    out
  end

  def export_working(papers)
    out = +"## Working papers\n\n"
    papers.each do |paper|
      plain = paper["plain"] || {}
      fields = [
        ["Title", paper["title"]],
        ["Short title", paper["short_title"]],
        ["Question", paper["question"]],
        ["Summary", paper["summary"]],
        ["With", paper["with"]],
        ["Status", paper["status"]],
        ["Program", paper["program"]],
        ["Abstract", paper["abstract"]],
        ["PDF path", paper["pdf"]],
        ["PDF may be public", paper["pdf_public"] ? "yes" : "no"]
      ] + plain_fields(plain)
      out << "### #{paper["title"]}\n"
      out << "id: working.#{paper["slug"]}\n\n"
      fields.each { |label, value| out << field(label, value) }
      Array(plain["conducted"]).each_with_index do |step, index|
        next unless step.is_a?(Hash)
        out << "#### Conducted step #{index + 1}\n\n"
        out << "##### Title\n\n#{step["title"].to_s.strip}\n\n"
        out << "##### Text\n\n#{step["text"].to_s.strip}\n\n"
      end
    end
    out
  end

  def section(title, id, fields)
    out = +"### #{title}\n"
    out << "id: #{id}\n\n"
    fields.each { |label, value| out << field(label, value) }
    out
  end

  def plain_fields(plain)
    results = plain["results"]
    results = results.is_a?(Array) ? results.join("\n\n") : results
    conducted = Array(plain["conducted"])
    conducted_text = conducted.first.is_a?(Hash) ? "" : conducted.join("\n\n")
    [
      ["Question", plain["question"]],
      ["About heading", plain["about_heading"]],
      ["About", Array(plain["about"]).join("\n\n")],
      ["Results heading", plain["results_heading"]],
      ["Results", results],
      ["Conducted heading", plain["conducted_heading"]],
      ["Conducted", conducted_text],
      ["Conducted note", plain["conducted_note"]],
      ["Figure reference", plain["figure"]],
      ["Related papers", Array(plain["related"]).join("\n")],
      ["Epigraph", plain["epigraph"]],
      ["Epigraph source", plain["epigraph_source"]],
      ["Try it", plain["try_it"]]
    ]
  end

  def field(label, value)
    "#### #{label}\n\n#{value.to_s.strip}\n\n"
  end

  def split_sections(text)
    sections = {}
    current = nil
    buffer = []
    text.each_line do |line|
      if line =~ /\Aid:\s+(\S+)\s*\z/
        sections[current] = buffer.join if current
        current = Regexp.last_match(1)
        buffer = []
      elsif current
        buffer << line
      end
    end
    sections[current] = buffer.join if current
    sections
  end

  def parse_pages(sections)
    {
      "home" => {
        "headline" => heading(sections, "pages.home", "Headline"),
        "lede" => heading(sections, "pages.home", "Lede")
      },
      "bio" => {
        "lede" => heading(sections, "pages.bio", "Lede"),
        "paragraphs" => paragraphs(heading(sections, "pages.bio", "Paragraphs")),
        "appointments" => heading(sections, "pages.bio", "Appointments"),
        "education" => heading(sections, "pages.bio", "Education"),
        "editorial" => heading(sections, "pages.bio", "Editorial")
      },
      "research" => {
        "lede" => heading(sections, "pages.research", "Lede")
      },
      "publications" => {},
      "working" => {
        "lede" => heading(sections, "pages.working", "Lede"),
        "why" => paragraphs(heading(sections, "pages.working", "Why this direction")),
        "going" => paragraphs(heading(sections, "pages.working", "Where it's going"))
      },
      "writing" => parse_writing(sections)
    }
  end

  def parse_writing(sections)
    block = sections["pages.writing"].to_s
    essays = []
    index = 1
    while block.match?(/^#### Essay #{index} title\s*$/)
      essays << {
        "title" => heading(sections, "pages.writing", "Essay #{index} title"),
        "sub" => heading(sections, "pages.writing", "Essay #{index} subtitle"),
        "date" => heading(sections, "pages.writing", "Essay #{index} date"),
        "url" => heading(sections, "pages.writing", "Essay #{index} URL")
      }
      index += 1
    end
    {
      "lede" => heading(sections, "pages.writing", "Lede"),
      "title" => heading(sections, "pages.writing", "Title"),
      "tagline" => heading(sections, "pages.writing", "Tagline"),
      "essays" => essays
    }
  end

  def parse_programs(sections)
    sections.keys.select { |id| id.start_with?("program.") }.map do |id|
      {
        "id" => id.sub(/\Aprogram\./, ""),
        "question" => heading(sections, id, "Question"),
        "take" => heading(sections, id, "Take"),
        "paragraphs" => parse_program_body(sections[id].to_s),
        "essay" => program_essay(sections[id].to_s),
        "papers" => parse_program_papers(sections[id].to_s)
      }
    end
  end

  def program_essay(block)
    return heading_from(block, "Essay") if block.match?(/^#### Essay\s*$/)

    Essay.format(parse_program_paragraphs(block))
  end

  def parse_program_body(block)
    return Essay.parse(heading_from(block, "Essay")) if block.match?(/^#### Essay\s*$/)

    parse_program_paragraphs(block)
  end

  def parse_program_papers(block)
    return nil unless block.match?(/^#### Papers\s*$/)

    heading_from(block, "Papers").each_line.filter_map do |line|
      next if line.strip.empty?

      n, label = line.strip.split(":", 2)
      next unless n && label

      label = label.strip
      if label.start_with?("wip:")
        { "n" => n.strip, "title" => label.sub(/\Awip:/, ""), "key" => "", "wip" => true }
      else
        { "n" => n.strip, "key" => label, "title" => "", "wip" => false }
      end
    end
  end

  def heading_from(block, label)
    match = block.match(/^#### #{Regexp.escape(label)}\s*\n+(.*?)(?=^#+ |\z)/m)
    raise "Missing #{label}" unless match

    match[1].to_s.strip
  end

  def parse_program_paragraphs(block)
    paragraphs = []
    current = nil
    pending = nil
    block.each_line do |line|
      if line =~ /\A#### Paragraph \d+\s*\z/
        paragraphs << current if current
        current = []
        pending = nil
      elsif line =~ /\A##### Text\s*\z/
        pending = { "text" => +"", "cites" => "" }
        current << pending if current
      elsif line =~ /\A##### Cites\s*\z/
        pending = current.last if current
        pending["cites"] = +"" if pending
        pending = { "mode" => "cites", "target" => pending }
      elsif line =~ /\A\#{1,3} /
        break
      elsif pending.is_a?(Hash) && pending["mode"] == "cites"
        pending["target"]["cites"] << line
      elsif pending
        pending["text"] << line
      end
    end
    paragraphs << current if current
    paragraphs.map do |segments|
      Array(segments).map do |segment|
        { "text" => segment["text"].to_s.sub(/\A\n+/, "").sub(/\n+\z/, ""), "cites" => segment["cites"].to_s.strip }
      end.reject { |segment| segment["text"].empty? && segment["cites"].empty? }
    end.reject(&:empty?)
  end

  def parse_published(sections)
    sections.keys.select { |id| id.start_with?("published.") }.map do |id|
      {
        "key" => id.sub(/\Apublished\./, ""),
        "title" => heading(sections, id, "Title"),
        "short_title" => heading(sections, id, "Short title"),
        "abstract" => heading(sections, id, "Abstract"),
        "publisher_url" => heading(sections, id, "Publisher URL"),
        "pdf" => heading(sections, id, "PDF path"),
        "program" => heading(sections, id, "Program"),
        "secondary" => heading(sections, id, "Secondary program"),
        "tags" => heading(sections, id, "Tags").split(",").map(&:strip).reject(&:empty?),
        "inferred" => yes?(heading(sections, id, "Program still needs confirmation")),
        "plain" => parse_plain(sections, id)
      }
    end
  end

  def parse_working(sections)
    sections.keys.select { |id| id.start_with?("working.") }.map do |id|
      {
        "slug" => id.sub(/\Aworking\./, ""),
        "title" => heading(sections, id, "Title"),
        "short_title" => heading(sections, id, "Short title"),
        "question" => heading(sections, id, "Question"),
        "summary" => heading(sections, id, "Summary"),
        "with" => heading(sections, id, "With"),
        "status" => heading(sections, id, "Status"),
        "program" => heading(sections, id, "Program"),
        "abstract" => heading(sections, id, "Abstract"),
        "pdf" => heading(sections, id, "PDF path"),
        "pdf_public" => yes?(heading(sections, id, "PDF may be public")),
        "plain" => parse_plain(sections, id)
      }
    end
  end

  def parse_plain(sections, id)
    block = sections[id].to_s
    steps = parse_conducted(block)
    conducted_text = optional_heading(sections, id, "Conducted")
    conducted = if steps.any?
      steps
    elsif conducted_text.nil?
      nil
    else
      paragraphs(conducted_text)
    end
    about = optional_heading(sections, id, "About")
    results = optional_heading(sections, id, "Results")
    related = optional_heading(sections, id, "Related papers")
    plain = {}
    assign_plain(plain, "question", optional_heading(sections, id, "Question"))
    assign_plain(plain, "about_heading", optional_heading(sections, id, "About heading"))
    assign_plain(plain, "about", about.nil? ? nil : paragraphs(about))
    assign_plain(plain, "results_heading", optional_heading(sections, id, "Results heading"))
    assign_plain(plain, "results", results.nil? ? nil : paragraphs(results).length > 1 ? paragraphs(results) : results)
    assign_plain(plain, "conducted_heading", optional_heading(sections, id, "Conducted heading"))
    assign_plain(plain, "conducted", conducted)
    assign_plain(plain, "conducted_note", optional_heading(sections, id, "Conducted note"))
    assign_plain(plain, "figure", optional_heading(sections, id, "Figure reference"))
    assign_plain(plain, "related", related.nil? ? nil : related.split(/[\n,]/).map(&:strip).reject(&:empty?))
    assign_plain(plain, "epigraph", optional_heading(sections, id, "Epigraph"))
    assign_plain(plain, "epigraph_source", optional_heading(sections, id, "Epigraph source"))
    assign_plain(plain, "try_it", optional_heading(sections, id, "Try it"))
    plain
  end

  def assign_plain(plain, key, value)
    return if value.nil?

    plain[key] = value
  end

  def parse_conducted(block)
    steps = []
    current = nil
    mode = nil
    block.each_line do |line|
      if line =~ /\A#### Conducted step \d+\s*\z/
        steps << current if current
        current = { "title" => +"", "text" => +"" }
        mode = nil
      elsif line =~ /\A##### Title\s*\z/
        mode = "title"
      elsif line =~ /\A##### Text\s*\z/
        mode = "text"
      elsif line =~ /\A\#{1,3} /
        break
      elsif current && mode
        current[mode] << line
      end
    end
    steps << current if current
    steps.map { |step| { "title" => step["title"].to_s.strip, "text" => step["text"].to_s.strip } }
         .reject { |step| step["title"].empty? && step["text"].empty? }
  end

  def heading(sections, id, label)
    value = optional_heading(sections, id, label)
    raise "Missing section: #{id}" unless sections[id]
    raise "Missing #{label} in #{id}" if value.nil?

    value
  end

  def optional_heading(sections, id, label)
    block = sections[id]
    return nil unless block

    match = block.match(/^#### #{Regexp.escape(label)}\s*\n+(.*?)(?=^#+ |\z)/m)
    match ? match[1].to_s.strip : nil
  end

  def paragraphs(text)
    text.to_s.split(/\n\s*\n/).map(&:strip).reject(&:empty?)
  end

  def yes?(value)
    %w[yes true y].include?(value.to_s.strip.downcase)
  end
end
