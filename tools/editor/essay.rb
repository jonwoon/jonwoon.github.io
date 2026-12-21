# Program essays as one readable text, with highlight and citation markup.
# Blank lines separate paragraphs. {highlighted text}[3] marks a cited span.
module Essay
  CITE = /\{([^{}]*)\}\[([0-9]+(?:\s*,\s*[0-9]+)*)\]/
  BARE_CITE = /\[[0-9]+(?:\s*,\s*[0-9]+)*\]/

  module_function

  def format(paragraphs)
    Array(paragraphs).map { |segments| format_paragraph(segments) }.join("\n\n")
  end

  def parse(text)
    text.to_s.gsub("\r\n", "\n").split(/\n[ \t]*\n+/).map { |paragraph| parse_paragraph(paragraph.strip) }.reject(&:empty?)
  end

  def cited_numbers(text)
    text.to_s.scan(CITE).flat_map { |_, cites| normalize_cites(cites).split(",") }.reject(&:empty?).uniq
  end

  def bare_cites(text)
    stripped = text.to_s.gsub(CITE, "")
    stripped.scan(BARE_CITE)
  end

  def format_paragraph(segments)
    Array(segments).map do |segment|
      text = segment["text"].to_s
      cites = normalize_cites(segment["cites"])
      next text if cites.empty?

      leading = text[/\A\s*/]
      trailing = text[/\s*\z/]
      "#{leading}{#{text.strip}}[#{cites}]#{trailing}"
    end.join
  end

  def parse_paragraph(text)
    segments = []
    position = 0
    text.to_s.scan(CITE) do
      match = Regexp.last_match
      before = text[position...match.begin(0)]
      highlighted = match[1].to_s
      if before.match?(/\A\s+\z/)
        highlighted = "#{before}#{highlighted.sub(/\A\s+/, "")}"
      else
        segments << { "text" => before, "cites" => "" } unless before.empty?
        if !segments.empty? && !segments.last["text"].end_with?(" ") && !highlighted.start_with?(" ")
          highlighted = " #{highlighted}"
        elsif segments.empty?
          highlighted = highlighted.sub(/\A\s+/, "")
        end
      end
      segments << { "text" => highlighted, "cites" => normalize_cites(match[2]) }
      position = match.end(0)
    end
    rest = text[position..].to_s
    segments << { "text" => rest, "cites" => "" } unless rest.empty?
    segments
  end

  def normalize_cites(value)
    value.to_s.split(",").map(&:strip).reject(&:empty?).join(",")
  end
end
