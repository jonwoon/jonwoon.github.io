# Updating the site

The preview is http://127.0.0.1:4000. These notes are for the local redesign. They are not part of the public site.

## Research overview

The page is `/research/`. Its wording and the list of papers for each program are in `_data/research.yml`.

Edit the headline, lede, umbrella questions, program questions, paragraphs, and pull quotes there. The page template reads that file on each build.

Each published paper in a program is a bibliography key, plus a number `n`:

```yaml
- n: '1'
  key: Woon:2008
```

The numbers in the prose (`cites`) match those `n` values. A range such as `3–5` means papers 3, 4, and 5. If you add, remove, or reorder papers, change the numbers in the list and in the prose together.

The sidebar title, journal abbreviation, year, and link come from `_bibliography/papers.bib`. The sidebar uses `shorttitle`. The link uses `html`. The abbreviation uses `abbr`.

## Bibliography

`_bibliography/papers.bib` is the record of published work.

- `title` is the full title. The publications page and the CV use this.
- `shorttitle` is the shorter title for the research overview sidebar. If a published paper has no `shorttitle`, the overview uses `title`.
- `abbr` is the journal abbreviation shown next to the year.
- `html` is the link from the overview sidebar.

`shorttitle` is omitted from the BibTeX shown on the site, along with the other site-only fields such as `abbr` and `html`.

## Work in progress

A project that is not in the bibliography yet stays in `_data/research.yml` with a title and `wip: true`. It does not need a key. The overview shows it as “Work in progress” and links to `/research/current/`.

When it is published, add the entry to `papers.bib` with `title`, `shorttitle`, `abbr`, year, and `html`. Then replace the YAML item with the new key and remove `wip`.

## Current projects

The page is `/research/current/`. Its wording and the project list are in `_data/current.yml`.

The landing has two feature stories. Each feature has a title, a guiding question, three movements, a pull quote, and the project ids that belong to it. The citation numbers in a movement are the order of those ids. If you add, remove, or reorder projects in a feature, the numbers follow the list.

Each project in the `projects` list has an id, a program, a title, and a question. A summary is optional. Leave it out until there is one. A project that belongs to a feature story sets `feature` to that feature’s id. The others appear only under “Also in progress” and in the full list.

Programs in the `programs` list supply the name and colour for the boxes, the filters, and the full list. A program with no projects outside the feature stories does not get an “Also in progress” box.

Key figures are still empty slots. The label comes from the feature’s `figure` field.

## Publications

`/publications/` lists every published article in `_bibliography/papers.bib`. The page uses `title`, the author list, the journal, the volume and issue, the year, the abstract, and the `html` link. It does not use `shorttitle`. A PDF icon appears only when the entry has a `pdf` field.

The program and the topic and method tags for each article are in `_data/publications.yml`, matched by the bibliography key. Change a program or a tag there. A program with `inferred: true` is marked with ° on the page because that assignment still needs confirmation. Remove `inferred` once it is confirmed.

Adding a published article means adding it to `papers.bib`, then adding the same key under `papers` in `_data/publications.yml` with a program and tags. Work in progress does not belong on this page.

## Writing

The page is `/writing/`. Its wording and the essay list are in `_data/writing.yml`.

The header, the subscribe link, and the “all essays” link come from that file. Each essay has a title, a subtitle, a date, a Substack URL, and an illustration. The page shows the essays in the order they are listed. Keep the four latest at the top. The feed is https://reflectivewren.substack.com/feed.

The flipbook band uses the title, the one-line description, and the link in `flipbook`. The spread is still an empty slot. Leave the description as the single sentence until there is a real second line. Do not add a placeholder note.
