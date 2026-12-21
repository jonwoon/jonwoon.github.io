# Local site editor

This tool is for editing the site on this machine. It is not part of the public site.

From the repository root:

```bash
export PATH="/opt/homebrew/opt/ruby@3.3/bin:/opt/homebrew/bin:$PATH"
bundle exec ruby tools/editor/server.rb
```

Then open http://127.0.0.1:4001. Keep the Jekyll preview running at http://127.0.0.1:4000.

The editor reads and writes the existing source files: `_bibliography/papers.bib`, `_data/*.yml`, `_wip/*.md`, and the page front matter. A save changes the fields you edited and leaves the rest of the file as it is. Each save is recorded in the History tab, with the field changes and a diff of the source files. Undo last save restores the files from before that save. Check the preview after a save.

Program essays are one text box. Leave a blank line between paragraphs. Mark highlighted text and its publication number as `{text}[3]`, or `{text}[1, 2]` when a span cites more than one paper. The editor then lists those numbers so you can choose the matching papers.

**Export copy** downloads `woon-site-copy.md`, one Markdown file with the page copy, program essays, and paper text. Edit that file, keep the headings and `id:` lines, then use **Import copy** to write the changes back. Import is recorded in History as one save. If you open the file in Word, save it back as Markdown or plain text and keep those headings and `id:` lines. Program essays in that file use the same `{text}[3]` markup, followed by the numbered paper list.
