# Local save history for the site editor.
require "fileutils"
require "json"
require "open3"
require "time"

module EditorHistory
  ROOT = File.expand_path("../..", __dir__)
  DIR = File.expand_path("history", __dir__)
  LOG = File.join(DIR, "log.json")
  SOURCES = [
    "_bibliography/papers.bib",
    "_data/*.yml",
    "_wip/*.md",
    "_pages/bio.md",
    "_pages/research.md",
    "_pages/publications.md",
    "_pages/current.md",
    "_pages/writing.md"
  ].freeze

  module_function

  def capture
    source_paths.each_with_object({}) do |relative, out|
      path = File.join(ROOT, relative)
      out[relative] = File.exist?(path) ? File.read(path) : nil
    end
  end

  def record(summary, before_files, after_files, fields)
    changes = file_changes(before_files, after_files)
    return nil if changes.empty?

    FileUtils.mkdir_p(DIR)
    id = Time.now.strftime("%Y-%m-%dT%H%M%S%z")
    id = "#{id}-#{entries.length + 1}"
    folder = File.join(DIR, id)
    FileUtils.mkdir_p(File.join(folder, "before"))
    FileUtils.mkdir_p(File.join(folder, "after"))

    diffs = {}
    changes.each do |relative|
      write_snapshot(folder, "before", relative, before_files[relative])
      write_snapshot(folder, "after", relative, after_files[relative])
      diffs[relative] = unified_diff(relative, before_files[relative], after_files[relative])
    end

    entry = {
      "id" => id,
      "at" => Time.now.iso8601,
      "summary" => summary,
      "files" => changes,
      "fields" => fields,
      "diffs" => diffs
    }
    all = entries
    all.unshift(entry)
    File.write(LOG, JSON.pretty_generate(all))
    entry
  end

  def entries
    return [] unless File.exist?(LOG)

    JSON.parse(File.read(LOG))
  rescue StandardError
    []
  end

  def find(id)
    entries.find { |entry| entry["id"] == id }
  end

  def undo_latest
    latest = entries.first
    raise "No save to undo" unless latest
    raise "The latest history entry is already an undo" if latest["summary"].to_s.start_with?("Undid ")

    folder = File.join(DIR, latest["id"], "before")
    latest["files"].each do |relative|
      snapshot = File.join(folder, relative)
      target = File.join(ROOT, relative)
      if File.exist?(snapshot)
        FileUtils.mkdir_p(File.dirname(target))
        File.write(target, File.read(snapshot))
      elsif File.exist?(target)
        File.delete(target)
      end
    end
    latest
  end

  def field_changes(before, after, prefix = "")
    changes = []
    if before.is_a?(Hash) && after.is_a?(Hash)
      (before.keys | after.keys).each do |key|
        path = prefix.empty? ? key.to_s : "#{prefix}.#{key}"
        changes.concat(field_changes(before[key], after[key], path))
      end
    elsif before.is_a?(Array) && after.is_a?(Array)
      if before.all? { |item| item.is_a?(Hash) && item["id"] } && after.all? { |item| item.is_a?(Hash) && item["id"] }
        ids = (before.map { |item| item["id"] } | after.map { |item| item["id"] })
        ids.each do |id|
          left = before.find { |item| item["id"] == id }
          right = after.find { |item| item["id"] == id }
          changes.concat(field_changes(left, right, "#{prefix}[#{id}]"))
        end
      elsif before != after
        changes << { "field" => prefix, "before" => summarize(before), "after" => summarize(after) }
      end
    elsif normalize(before) != normalize(after)
      changes << { "field" => prefix, "before" => summarize(before), "after" => summarize(after) }
    end
    changes
  end

  def source_paths
    SOURCES.flat_map { |pattern| Dir.glob(pattern, base: ROOT) }.uniq.sort
  end

  def file_changes(before_files, after_files)
    (before_files.keys | after_files.keys).select { |relative| before_files[relative] != after_files[relative] }
  end

  def write_snapshot(folder, side, relative, contents)
    return if contents.nil?

    path = File.join(folder, side, relative)
    FileUtils.mkdir_p(File.dirname(path))
    File.write(path, contents)
  end

  def unified_diff(relative, before, after)
    before_path = File.join(DIR, "tmp-before")
    after_path = File.join(DIR, "tmp-after")
    File.write(before_path, before.to_s)
    File.write(after_path, after.to_s)
    out, _status = Open3.capture2("diff", "-u", "--label", "before/#{relative}", "--label", "after/#{relative}", before_path, after_path)
    out
  ensure
    File.delete(before_path) if before_path && File.exist?(before_path)
    File.delete(after_path) if after_path && File.exist?(after_path)
  end

  def summarize(value)
    text = case value
           when Array then value.map { |item| item.is_a?(Hash) ? item["text"] || item["title"] || item.to_s : item.to_s }.join("\n\n")
           when Hash then value.to_s
           else value.to_s
           end
    text.length > 400 ? "#{text[0, 400]}…" : text
  end

  def normalize(value)
    value.nil? ? "" : value
  end
end
