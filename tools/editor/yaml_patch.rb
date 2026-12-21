# In-place YAML edits. Keep the rest of the file as it is.
require "yaml"
require "date"

module YamlPatch
  module_function

  def format_scalar(value)
    text = value.to_s
    return "''" if text.empty?
    return text if %w[true false].include?(text)
    return text if text.match?(/\A[A-Za-z0-9_.:\/-]+\z/) && !text.match?(/\A(true|false|null|yes|no|on|off)\z/i) && !text.match?(/\A-?\d+(\.\d+)?\z/)
    text.inspect
  end

  def format_flow_list(values)
    "[" + Array(values).map { |item| item.to_s }.join(", ") + "]"
  end

  def replace_scalar(text, key, value, occurrence: 0)
    lines = text.lines
    found = -1
    lines.each_with_index do |line, index|
      next unless key_line?(line, key)

      found += 1
      next unless found == occurrence

      finish = scalar_finish(lines, index)
      return text if scalar_value(lines[index...finish].join, key) == value.to_s

      prefix = line[/\A\s*-\s+/] || line[/\A */]
      lines[index...finish] = ["#{prefix}#{key}: #{format_scalar(value)}\n"]
      return lines.join
    end
    raise "Could not find #{key} in YAML"
  end

  def replace_scalar_in(text, key, value)
    replace_scalar(text, key, value, occurrence: 0)
  end

  def upsert_scalar_in(text, key, value, after_key: nil)
    return replace_scalar_in(text, key, value) if text.lines.any? { |line| key_line?(line, key) }
    return delete_scalar_in(text, key) if value.nil?

    lines = text.lines
    indent = if lines.first.to_s =~ /\A(\s*)-\s+/
      "#{Regexp.last_match(1)}  "
    else
      "#{lines.first[/\A */]}  "
    end
    insert_at = lines.length
    if after_key
      lines.each_with_index do |line, index|
        insert_at = index + 1 if key_line?(line, after_key)
      end
    end
    lines.insert(insert_at, "#{indent}#{key}: #{format_scalar(value)}\n")
    lines.join
  end

  def delete_scalar_in(text, key)
    lines = text.lines
    lines.each_with_index do |line, index|
      next unless key_line?(line, key)

      finish = scalar_finish(lines, index)
      lines[index...finish] = []
      return lines.join
    end
    text
  end

  def replace_flow_list_in(text, key, values)
    lines = text.lines
    lines.each_with_index do |line, index|
      next unless key_line?(line, key)

      finish = scalar_finish(lines, index)
      indent = line[/\A */]
      rendered = Array(values).empty? ? "[]" : format_flow_list(values)
      lines[index...finish] = ["#{indent}#{key}: #{rendered}\n"]
      return lines.join
    end
    upsert_scalar_in(text, key, format_flow_list(values))
  end

  def replace_string_list(text, key, values, item_indent: nil)
    lines = text.lines
    start = lines.index { |line| key_line?(line, key) }
    raise "Could not find #{key} in YAML" unless start

    indent = lines[start][/\A */]
    finish = block_finish(lines, start)
    current = YAML.safe_load(lines[start...finish].join, permitted_classes: [Date, Time])
    return text if current.is_a?(Hash) && Array(current[key]).map(&:to_s) == Array(values).map(&:to_s)

    item_indent ||= indent + "  "
    block = ["#{indent}#{key}:\n"]
    Array(values).each { |item| block << "#{item_indent}- #{format_scalar(item)}\n" }
    lines[start...finish] = block
    lines.join
  end

  def replace_block(text, key, rendered)
    lines = text.lines
    start = lines.index { |line| key_line?(line, key) }
    raise "Could not find #{key} in YAML" unless start

    finish = block_finish(lines, start)
    lines[start...finish] = [rendered.end_with?("\n") ? rendered : "#{rendered}\n"]
    lines.join
  end

  def record_range(text, id_key, id)
    lines = text.lines
    start = lines.index { |line| record_start?(line, id_key, id) }
    raise "Could not find #{id_key} #{id}" unless start

    indent = lines[start][/\A */].length
    finish = start + 1
    while finish < lines.length
      line = lines[finish]
      stripped = line.strip
      current = line[/\A */].length
      break if stripped.start_with?("- ") && current <= indent
      break if !stripped.empty? && current < indent
      finish += 1
    end
    [start, finish]
  end

  def replace_record(text, id_key, id)
    start, finish = record_range(text, id_key, id)
    lines = text.lines
    updated = yield lines[start...finish].join
    lines[start...finish] = [updated.end_with?("\n") ? updated : "#{updated}\n"]
    lines.join
  end

  def mapping_range(text, key)
    lines = text.lines
    start = lines.index { |line| key_line?(line, key) && line[/\A */].empty? }
    raise "Could not find #{key}" unless start

    finish = start + 1
    while finish < lines.length
      line = lines[finish]
      break if !line.strip.empty? && line[/\A */].empty? && !line.start_with?(" ")
      finish += 1
    end
    [start, finish]
  end

  def key_line?(line, key)
    line.match?(/\A\s*(?:-\s+)?#{Regexp.escape(key)}:\s*/)
  end

  def record_start?(line, id_key, id)
    line.match?(/\A\s*-\s+#{Regexp.escape(id_key)}:\s*["']?#{Regexp.escape(id)}["']?\s*\z/)
  end

  def scalar_finish(lines, index)
    line = lines[index]
    indent = line[/\A */].length
    raw = line.split(":", 2)[1].to_s
    finish = index + 1
    if raw.strip.match?(/\A[>|]/)
      while finish < lines.length && continuation?(lines[finish], indent)
        finish += 1
      end
    elsif unclosed_quote?(raw)
      quoted = raw
      while finish < lines.length && unclosed_quote?(quoted)
        quoted += lines[finish]
        finish += 1
      end
    else
      while finish < lines.length && continuation?(lines[finish], indent) && !lines[finish].strip.start_with?("- ")
        break if key_line?(lines[finish], lines[finish].strip.split(":", 2).first.to_s.sub(/\A-\s+/, "")) && lines[finish][/\A */].length <= indent + 2 && lines[finish].include?(":")
        finish += 1
      end
    end
    finish
  end

  def block_finish(lines, index)
    indent = lines[index][/\A */].length
    finish = index + 1
    while finish < lines.length
      line = lines[finish]
      break if !line.strip.empty? && line[/\A */].length <= indent && !line.strip.start_with?("- ")
      break if line.strip.start_with?("- ") && line[/\A */].length < indent
      finish += 1
    end
    finish
  end

  def continuation?(line, indent)
    return true if line.strip.empty?
    line[/\A */].length > indent
  end

  def unclosed_quote?(text)
    stripped = text.to_s.strip
    return false unless stripped.start_with?('"', "'")

    quote = stripped[0]
    stripped[1..].count(quote).even?
  end

  def scalar_value(span, key)
    loaded = YAML.safe_load(span, permitted_classes: [Date, Time])
    loaded = loaded.first if loaded.is_a?(Array)
    value = loaded.is_a?(Hash) ? loaded[key] : loaded
    value.to_s
  rescue StandardError
    span.to_s
  end
end
