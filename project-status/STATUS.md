# Jonathan Woon site redesign

Last updated: 2026-12-21. Evidence cutoff: local branch `december` in `/Users/WOON/Projects/jonwoon.github.io`, commit `82ca431` plus uncommitted editor work. Preview is at http://127.0.0.1:4000. The local editor is at http://127.0.0.1:4001. Nothing from `redesign` or `december` has been pushed. The live site is unchanged.

## Summary

The December 2026 design is now the local site. October records remain the content source. Jonathan accepted the larger type scale, and that change is committed as `4a55181`. Page tweaks for publications spacing and grid, nav order, 1:2 short-page alignment, and a new-tab CV are committed as `82ca431`. A local editor inventories papers and edits page, program, and paper text by writing the existing source files. Program essays are now one text box with `{text}[3]` citation markup, then a picker for the matching papers. Each save keeps a field changelog and a file diff. The editor can export and import all of that copy as one Markdown file. The live GitHub Pages site still deploys from `master` only.

## Objective

Rebuild the public site in the December design, fill it with the settled October, CV, and live-about content, and leave a clear list of remaining owner work. Publish only when Jonathan asks.

## Current phase

A local December preview is in place on `december`. The accepted type scale and the first page tweaks are committed. A local editor is running at http://127.0.0.1:4001 and is not committed.

## Confirmed

Repository:

- `redesign` is frozen at `3719190`.
- `december` is the working branch. The December rebuild is `63a7a24`. The type scale is `4a55181`. The page tweaks are `82ca431`.
- Do not push, merge, or edit the live site until Jonathan asks.
- October data stays canonical. December pages are generated from it. There is no separate `_papers` collection.

Design:

- Sticky navy top bar. Nav: bio, research, publications, writing, ···, cv. CV stays at the right.
- The ··· menu holds teaching and leadership placeholders. If `nav.more` is empty, the ··· control is omitted.
- CV opens the October 2026 PDF in a new tab.
- Source Serif 4 and IBM Plex Mono are self-hosted.
- Phone layout is one column, captioned door photos, and a single menu button.
- Jonathan accepted the larger type scale on 2026-12-20. Nav 16.5px, name 24px, home headline 44px, page titles 42px, body and ledes 20.5px, card titles 22px, card text 17px, footer and mono labels 15px. Layout width stays 1120px.
- Publications sort and group controls have space below them and between wrapped lines. Group by program keeps two cards per row on desktop, including a filtered program view. Phone stays one column.
- On pages shorter than the window, leftover space is split 1 part above the content and 2 parts below. Long pages keep the usual top padding.

Content:

- Home headline: People disagree. I study what politics does with that.
- Home and bio opening use the December lede.
- Research lede uses the December copy. Program questions and essays start from the later October revisions.
- Each published article has one main program from `_data/publications.yml`. Secondary programs: HWW:2011, Woon:2012, and Woon:2014 are Power with Rules; MinozziWoon:2016 is Rules with Truth.
- Work in progress is the 11 October 2026 CV manuscripts plus Just a Meme? and Religious Compassion.
- Working-paper titles follow the CV, except Religious Compassion keeps the October title and the meme paper uses “Just a Meme? When Official Communication Disrespects.”
- Bio uses the live about paragraphs plus CV appointments, education, and editorial service.
- Portrait currently uses the December illustration.

Editor:

- The editor is local only. It is not part of the public site.
- Start it with `bundle exec ruby tools/editor/server.rb`.
- It inventories 29 published papers and 13 working papers, with flags for missing or templated abstracts, missing plain language, unconfirmed programs, private PDFs, and missing files.
- It edits home, bio, research, publications, work in progress, writing, program essays, and paper records.
- Clicking a paper in the inventory collapses the paper list.
- Program essays are one text box. A blank line separates paragraphs. Highlighted cited text is marked `{text}[3]`, or `{text}[1, 2]` when a span cites more than one paper. The editor then lists those numbers so the matching papers can be chosen.
- Saves write `_bibliography/papers.bib`, `_data/*.yml`, `_wip/*.md`, and page front matter. A save changes the edited fields and leaves the rest of the file as it is.
- Each save is recorded in the History tab with the field changes and a diff of the source files. Undo last save restores the files from before that save.
- Export copy downloads `woon-site-copy.md`, one Markdown file with the page copy, program essays, and paper text. Import copy writes that file back. Keep the headings and `id:` lines when editing the file. Program essays in that file use the same `{text}[3]` markup.

## Provisional

- Asymmetric Partisan Perceptions is assigned to Power, Contested until Jonathan confirms.
- Program breadcrumbs name the area, which has no page of its own.
- Door pictures are temporary handoff images, not fitted to the door proportions.
- Awareness and Fairness is the only paper with plain-language sections.

## Remaining owner work

1. Make door images fitted to the door proportions.
2. Choose illustration or photo for the portrait.
3. Edit the October program essays, bio, and the work-in-progress closing copy.
4. Write plain-language sections for the other papers.
5. Replace the two templated 2025 abstracts: BurdeaWoon:2025 and MinozziWoon:2025.
6. Write teaching and leadership pages.
7. Confirm which working-paper PDFs may be public before any release.
8. Confirm the program for Asymmetric Partisan Perceptions.
9. Add abstracts for Voting as Fighting and Beyond Equilibrium.
10. Decide whether program breadcrumbs should keep the area name or drop to Research.
11. Design the phone layout more fully if the current one-column treatment is not enough.
12. Provide any further page and template layout adjustments.

## Leave behind

- The October left-rail shell.
- Publishing from `redesign` or `december`.
- Replacing `papers.bib` with a new `_papers` collection.
- Treating the Claude Design artboard as the size of the live browser page.
- Editing site copy by hand in YAML as the long-term workflow.
- Opening the CV in a PDF frame.
- Editing program essays as separate paragraph and citation fields.

## Sources

- December design: `/Users/WOON/Library/CloudStorage/Dropbox/website/handoffs/woon-site-handoff`.
- October content: `_bibliography/papers.bib`, `_data/*.yml`, `_wip/`.
- Live about copy: Dropbox live checkout `_pages/about.md`.
- CV: `assets/pdf/jonathan.woon.10.2026.pdf`.
- Editor: `tools/editor/`.
