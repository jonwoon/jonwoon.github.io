# Builds the publications page from _bibliography/papers.bib.
# Program and tag assignments stay in _data/publications.yml.
# The page uses the full title, not the short title.
require "uri"

module Jekyll
  class PublicationRecords < Generator
    priority :low

    def generate(site)
      publications = site.data["publications"]
      return unless publications

      bibliography = load_bibliography(site)
      programs = index(publications["programs"], "id")
      tags = index(publications["tags"], "key")
      assignments = index(publications["papers"], "key")
      records = []

      bibliography.each do |entry|
        next unless entry.is_a?(BibTeX::Entry)

        key = entry.key.to_s
        assignment = assignments[key] || {}
        unless assignments[key]
          Jekyll.logger.warn "Publications:", "no program or tags for #{key}"
        end

        program = programs[assignment["program"].to_s] || {}
        chips = Array(assignment["tags"]).filter_map { |tag| tags[tag.to_s] }
        topics, methods = chips.partition { |tag| tag["type"] == "topic" }
        chips = topics + methods

        records << {
          "key" => key,
          "title" => plain(entry.title),
          "authors" => authors(entry),
          "year" => plain(entry.year),
          "cite" => cite(entry),
          "abstract" => plain(entry[:abstract]),
          "url" => plain(entry[:html]),
          "host" => host(plain(entry[:html])),
          "pdf" => plain(entry[:pdf]),
          "program" => assignment["program"].to_s,
          "program_title" => program["title"].to_s,
          "inferred" => assignment["inferred"] == true,
          "color" => program["color"] || "#3a4148",
          "deep" => program["deep"] || "#e3e8ef",
          "tags" => chips.map { |tag| tag["key"] },
          "chips" => chips
        }
      end

      publications["records"] = records
    end

    private

    def load_bibliography(site)
      source = site.config.dig("scholar", "source").to_s.sub(%r{\A/}, "")
      source = "_bibliography" if source.empty?
      file = site.config.dig("scholar", "bibliography") || "papers.bib"
      BibTeX.open(File.join(site.source, source, file))
    end

    def index(list, field)
      Array(list).each_with_object({}) { |item, out| out[item[field].to_s] = item }
    end

    def authors(entry)
      return "" unless entry.author

      names = entry.author.map { |name| person(name) }.reject(&:empty?)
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

    def host(url)
      return "" if url.empty?

      URI.parse(url).host.to_s.sub(/\Awww\./, "")
    rescue URI::InvalidURIError
      ""
    end

    def plain(value)
      return "" if value.nil?

      value.to_s.gsub(/\\&/, "&").gsub(/[{}]/, "").gsub(/\s+/, " ").strip
    end
  end
end
