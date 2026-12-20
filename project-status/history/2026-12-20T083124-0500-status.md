# Jonathan Woon site redesign

Last updated: 2026-10-11. Evidence cutoff: local branch `redesign` in `/Users/WOON/Projects/jonwoon.github.io`. Commit `9eddb4c` holds the shell, homepage, and research overview. Current projects, publications, and writing are in the working tree and are not committed. Nothing from this branch has been pushed.

## Summary

The redesign is a local Jekyll build of the October 2026 design, previewed at http://127.0.0.1:4000. The left-rail shell, homepage, research overview, current projects, publications, and writing pages are in place. CV still uses its previous inner page inside that shell. Explore is still a short placeholder. The live site is unchanged.

## Objective

Rebuild the public site’s presentation on Jekyll and al-folio, following the locked October 2026 design. Copy may be revised. Publish only when Jonathan asks. Public pages show published work and genuinely active projects only.

## Current phase

Writing is built. The five locked pages from the October handoff are in the local preview. Explore remains a placeholder.

## Confirmed

Navigation:

- Order and labels: about, research, publications, explore, writing, cv.
- Research children: overview (`/research/`) and current projects (`/research/current/`).
- On a research page, including anything under `/research/`, the submenu is open when the page loads and stays open. On every other page it starts closed. The first hover or keyboard focus on those other pages opens it, and it stays open until the reader leaves that page. A non-research page always loads with it closed.
- `writing` is the public label for The Reflective Wren. `explore` is reserved for interactive demos and is still to be developed.
- The email address in the rail keeps its underline. Other links use a hover color only.

Research overview (35a):

- `/research/` is the locked overview: two umbrellas, four programs, click to open a program. Hover highlights a program. Inside a program, tabs switch on hover, and citations cross-highlight with the paper list.
- Prose for the overview lives in `_data/research.yml`. The page template reads that file. It is the file to edit when the wording changes.
- A published paper in a program is listed by its key in `_bibliography/papers.bib`. The overview sidebar uses that entry’s `shorttitle`, then `abbr`, year, and `html`. The publications page and the CV use `title`. If `shorttitle` is missing, the overview uses `title`. Work in progress has no bibliography entry yet, so it stays in the YAML with `wip: true` and a title. Citation numbers in the prose match the `n` on each paper, and both are renumbered together.
- How to change the overview, the bibliography, current projects, publications, writing, and work in progress is written in `project-status/EDITING.md`.
- The page uses the same 120px top padding as the homepage. The design’s 32px top was only so the diagram fit an 820px frame. This page scrolls, so that squeeze is not used.
- The diagram stays within 880px so the stagger keeps the locked proportions on a wide screen.

Current projects (37a):

- `/research/current/` opens on two feature stories, When inequality has a history and Politics as a contest, plus the other active projects. Clicking a feature opens it. Once one is open, the tabs switch on hover. Citations cross-highlight with that feature’s project list. “Also in progress” opens the full list filtered to that program, with the feature stories hidden until “show featured too.” “See all” lists every project. The full list can show titles or questions, and a row opens its question, summary, and co-authors.
- Wording and the project list live in `_data/current.yml`. The page reads that file.
- The page uses the locked padding, 72px 96px 56px. The content stays within 880px. On the landing, the cards sit in the space under the introduction.
- Key figures are still empty labeled slots.

Publications (32a):

- `/publications/` lists every published article in `_bibliography/papers.bib`. Work in progress is not on this page. The page uses the full `title`, authors, journal, volume and issue, year, abstract, and journal link. It does not use `shorttitle`. A PDF icon appears only when an entry has a `pdf` field. None of the current entries do.
- The reader can organize by date, program, topic, or method. Date offers newest and oldest. The other modes offer All plus the options, with counts. Programs sit in a two-by-two set: Rules and Power above Truth and Justice. Grouped views put a heading on each group. A paper with more than one topic or method appears under each. A non-date view can flip newest and oldest. The title opens the abstract. A topic or method chip, or the program label, filters to that view. The journal icon links out.
- Program and tag assignments live in `_data/publications.yml`, matched to bibliography keys. The page reads that file and the bibliography.
- The page uses the locked padding, 120px 96px 72px, on the steel ground. The content stays within 880px.
- Seven program assignments are marked `inferred: true` and show a degree mark: Woon et al. 2024 and Pronin and Woon 2023 under justice; Minozzi and Woon 2019 under truth; Dancey et al. 2019, Woon and Kanthak 2019, Woon 2018, and Chaudoin and Woon 2018 under power. The topic and method vocabulary is the draft from the October handoff. Jonathan should confirm both.

Writing (20a):

- `/writing/` is The Reflective Wren, on the cream Wren ground, with the locked padding 112px 96px 64px. The content stays within 880px.
- The header is the wren mark, the title, the tagline, and a Subscribe chip. The four latest essays are a list. Hovering or focusing an essay shows its rust dot and swaps the illustration, subtitle, and “Read on Substack” link. The first essay is selected when the page loads. “all essays on Substack” follows the list.
- The essay list, subscribe link, and archive link live in `_data/writing.yml`. The four entries were taken from the live feed at https://reflectivewren.substack.com/feed on 2026-10-11: Who Sees the Ground?, What We Inherit, I Shall Not Want, and Who Wrote This?. The welcome post is older and is not in the list.
- Leadership, Bird by Bird follows, with “open it” linking to `/wren-and-reflection/`. The description is the single sentence from the design. The spread is still the labeled slot from the board. The illustrations are the crops already in the design.

Where the work lives:

- Working copy: `/Users/WOON/Projects/jonwoon.github.io`, branch `redesign`. The shell, homepage, and research overview are commit `9eddb4c`, cut from `master` at `2665d17`.
- Preview with `bundle exec jekyll serve` at http://127.0.0.1:4000. The shell needs Homebrew Ruby 3.3 on `PATH`. A new Jekyll plugin is loaded only when the server restarts.
- Do not push, merge, or edit the Dropbox checkout of the live site until Jonathan asks.
- Design reference: the 2026-10-10 handoff in Dropbox, `website_redesign_updated_full_2026_10_10`. Port the design, not its template syntax.
- This `project-status/` folder is the build record. Jekyll excludes it, so it is not part of the public site.

Visual direction already locked in the handoff:

- Homepage 22b: four doors (What I study, What I'm working on, Things to try, Writing for everyone). The active row uses a deeper tint, and the page ground follows that door. No auto-advancing carousel.
- Type: Archivo and IBM Plex Mono. Paper `#f1f2f0`. Blue `#1b4ff0` is a hover color on the shell.
- Door colors: research navy `#0f2137`, current work slate `#35506b`, explore green-charcoal `#3e4a45`, writing rust `#a3461f`.

## Provisional

Narrow screens, at 960px and below. The rail collapses to a bar (portrait, name, menu). Hovering the bar, or using the menu button, opens the rest of the navigation over the page. On the research overview the two umbrellas stack, and the four programs stack under them. On current projects the feature cards and program boxes stack. On publications the paper rows stack. On writing the essay list, preview, and flipbook stack. This is acceptable for now. Jonathan wants to come back and tweak the narrow rail. Do not treat the current narrow treatment as locked.

## Before current projects can be published

These are in the local preview because the locked page includes them. They still block a public release of that page:

- Voting as Fighting and Path-Independent Justice are still marked Private in the atlas. Jonathan has to approve them before they go on the public site.
- Memes Matter and Beyond Equilibrium have no summary yet. The page lists them without one.
- Every key figure is still a placeholder.

## In the working copy

- Left rail on every page, homepage doors, the research overview, current projects, publications, and writing.
- A placeholder page for explore.
- CV keeps its previous content inside the rail.
- Local gem updates so the site serves on Ruby 3.3 (Jekyll 4.4.1, bibtex-ruby 6.2.0). `Gemfile.lock` stays gitignored.

## Not started

- Real explore demos.
- A public staging URL.

## Next

1. Later, revisit the narrow-screen rail.
2. Before any public release of current projects, resolve the private projects, the two missing summaries, and the key figures.
3. When convenient, confirm the seven inferred program assignments and the draft topic and method tags.
4. When there is a real second sentence and a spread image, add them to the flipbook band. Explore stays a placeholder until there are demos.

## Leave behind

- The old research page of work-in-progress tiles. `/research/` is the overview. Active projects belong on current projects.
- The previous publications page of category filters and the generated bibliography. `/publications/` is the organized list.
- The placeholder writing page. `/writing/` is The Reflective Wren.
- A research submenu that starts closed on a research page. Research pages show overview and current projects as soon as they load.
- A research submenu that closes as soon as the pointer leaves. Once opened, it stays for that page.
- The September staging branch’s top navigation. The shell is a left rail.
- Publishing from `redesign`. GitHub Pages deploys from `master` only.
- Bracket notes such as “summary to add” on the public page. A missing summary is left blank.

## Sources

- Visual decision trail: `CLAUDE.md` in the October handoff folder.
- Content architecture: `handoffs/website-redesign-2026-09-08/project-status/STATUS.md`. That briefing still governs what may be public. Its homepage layout is retired.
- Research overview copy and behavior: the `R26` data and 35a board in the October canvas.
- Current projects copy and behavior: the `MORE37` data and 37a board in the October canvas.
- Publications behavior: the 32a board in the October canvas. Article text comes from `_bibliography/papers.bib`.
- Writing behavior: the 20a board in the October canvas. Essay text and links come from the Reflective Wren feed, stored in `_data/writing.yml`.
- How to update the pages and bibliography: `project-status/EDITING.md`.
