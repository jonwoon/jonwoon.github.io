#!/usr/bin/env ruby
# Local editor for Jonathan Woon's site. Binds to localhost only.
require "webrick"
require "json"
require_relative "store"

ROOT = File.expand_path("public", __dir__)
PORT = (ENV["EDITOR_PORT"] || "4001").to_i

def json(res, status, payload)
  res.status = status
  res["Content-Type"] = "application/json; charset=utf-8"
  res.body = JSON.generate(payload)
end

def read_json(req)
  JSON.parse(req.body.to_s.empty? ? "{}" : req.body)
end

class NoCacheFileHandler < WEBrick::HTTPServlet::FileHandler
  def do_GET(req, res)
    super
    res["Cache-Control"] = "no-store"
  end
end

server = WEBrick::HTTPServer.new(
  Port: PORT,
  BindAddress: "127.0.0.1",
  AccessLog: [],
  Logger: WEBrick::Log.new($stderr, WEBrick::Log::INFO)
)
server.mount("/", NoCacheFileHandler, ROOT)

server.mount_proc "/api/state" do |_req, res|
  json(res, 200, EditorStore.state)
rescue StandardError => e
  json(res, 500, "error" => e.message)
end

server.mount_proc "/api/export" do |_req, res|
  res.status = 200
  res["Content-Type"] = "text/markdown; charset=utf-8"
  res["Content-Disposition"] = 'attachment; filename="woon-site-copy.md"'
  res.body = EditorStore.export_markdown
rescue StandardError => e
  json(res, 500, "error" => e.message)
end

server.mount_proc "/api/import" do |req, res|
  raise "Import requires POST" unless req.request_method == "POST"
  json(res, 200, EditorStore.import_markdown(req.body.to_s.force_encoding("UTF-8")))
rescue StandardError => e
  json(res, 400, "error" => e.message)
end

server.mount_proc "/api/history" do |req, res|
  if req.path == "/api/history/undo"
    raise "Undo requires POST" unless req.request_method == "POST"
    json(res, 200, EditorStore.undo_latest)
  elsif req.path == "/api/history" || req.path == "/api/history/"
    json(res, 200, EditorStore.history)
  else
    id = req.path.sub(%r{\A/api/history/}, "")
    raise "Missing history id" if id.empty? || id.include?("/")
    json(res, 200, EditorStore.history_entry(id))
  end
rescue StandardError => e
  json(res, 400, "error" => e.message)
end

server.mount_proc "/api/published" do |req, res|
  key = req.path.sub(%r{\A/api/published/}, "")
  raise "Missing paper key" if key.empty? || key.include?("/")
  json(res, 200, EditorStore.save_published(key, read_json(req)))
rescue StandardError => e
  json(res, 400, "error" => e.message)
end

server.mount_proc "/api/working" do |req, res|
  slug = req.path.sub(%r{\A/api/working/}, "")
  raise "Missing paper slug" if slug.empty? || slug.include?("/")
  json(res, 200, EditorStore.save_working(slug, read_json(req)))
rescue StandardError => e
  json(res, 400, "error" => e.message)
end

server.mount_proc "/api/page" do |req, res|
  name = req.path.sub(%r{\A/api/page/}, "")
  raise "Missing page" if name.empty? || name.include?("/")
  json(res, 200, EditorStore.save_page(name, read_json(req)))
rescue StandardError => e
  json(res, 400, "error" => e.message)
end

server.mount_proc "/api/program" do |req, res|
  id = req.path.sub(%r{\A/api/program/}, "")
  raise "Missing program" if id.empty? || id.include?("/")
  json(res, 200, EditorStore.save_program(id, read_json(req)))
rescue StandardError => e
  json(res, 400, "error" => e.message)
end

trap("INT") { server.shutdown }
puts "Editor: http://127.0.0.1:#{PORT}"
puts "Preview: http://127.0.0.1:4000"
server.start
