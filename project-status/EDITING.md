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

## Publications

`/publications/` is generated from `papers.bib`. Changing a `title` there changes the publications page. Changing `shorttitle` does not.
