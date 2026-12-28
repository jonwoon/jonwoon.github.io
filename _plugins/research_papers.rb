# Fills research-overview papers from _bibliography/papers.bib.
# Prose stays in _data/research.yml. A paper listed with a `key` takes its
# short title, journal abbreviation, year, and link from that bibliography entry.
# The publications page keeps using the full title.
module Jekyll
  class ResearchPapers < Generator
    priority :low

    def generate(site)
      research = site.data["research"]
      return unless research && research["umbrellas"]

      bibliography = load_bibliography(site)
      research["umbrellas"].each do |umbrella|
        umbrella["programs"].each do |program|
          (program["papers"] || []).each do |paper|
            resolve(paper, bibliography)
          end
        end
      end
    end

    private

    def load_bibliography(site)
      source = site.config.dig("scholar", "source").to_s.sub(%r{\A/}, "")
      source = "_bibliography" if source.empty?
      file = site.config.dig("scholar", "bibliography") || "papers.bib"
      path = File.join(site.source, source, file)
      BibTeX.open(path)
    end

    def resolve(paper, bibliography)
      key = paper["key"].to_s.strip
      return if key.empty?

      entry = bibliography[key]
      unless entry
        Jekyll.logger.warn "Research overview:", "no bibliography entry for #{key}"
        paper["title"] = "Missing from bibliography: #{key}"
        paper["wip"] = false
        return
      end

      short_title = plain(entry[:shorttitle])
      paper["title"] = short_title.empty? ? plain(entry.title) : short_title
      abbr = plain(entry[:abbr])
      year = plain(entry.year)
      paper["venue"] = [abbr, year].reject(&:empty?).join(" · ")
      paper["url"] = plain(entry[:html])
      paper["wip"] = false
    end

    def plain(value)
      return "" if value.nil?

      value.to_s.gsub(/\\&/, "&").gsub(/[{}]/, "").gsub(/\s+/, " ").strip
    end
  end
end
