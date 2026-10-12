# Jonathan Woon site redesign

Last updated: 2026-10-11. Evidence cutoff: local branch `redesign` in `/Users/WOON/Projects/jonwoon.github.io`, based on `2665d17`, with the shell and research overview still uncommitted. Nothing from this branch has been pushed.

## Summary

The redesign is a local Jekyll build of the October 2026 design, previewed at http://127.0.0.1:4000. The left-rail shell, homepage, and research overview are in place. Publications and CV still use their previous inner pages inside that shell. Explore, writing, and current projects are short placeholders. The live site is unchanged.

## Objective

Rebuild the public site’s presentation on Jekyll and al-folio, following the locked October 2026 design. Copy may be revised. Publish only when Jonathan asks. Public pages show published work and genuinely active projects only.

## Current phase

Research overview is built. The next page to build, when asked, is current projects.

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
- How to change the overview, the bibliography, and work in progress is written in `project-status/EDITING.md`.
- The page uses the same 120px top padding as the homepage. The design’s 32px top was only so the diagram fit an 820px frame. This page scrolls, so that squeeze is not used.
- The diagram stays within 880px so the stagger keeps the locked proportions on a wide screen.

Where the work lives:

- Working copy: `/Users/WOON/Projects/jonwoon.github.io`, branch `redesign`, cut from `master` at `2665d17`.
- Preview with `bundle exec jekyll serve` at http://127.0.0.1:4000. The shell needs Homebrew Ruby 3.3 on `PATH`.
- Do not push, merge, or edit the Dropbox checkout of the live site until Jonathan asks.
- Design reference: the 2026-10-10 handoff in Dropbox, `website_redesign_updated_full_2026_10_10`. Port the design, not its template syntax.
- This `project-status/` folder is the build record. Jekyll excludes it, so it is not part of the public site.

Visual direction already locked in the handoff:

- Homepage 22b: four doors (What I study, What I'm working on, Things to try, Writing for everyone). The active row uses a deeper tint, and the page ground follows that door. No auto-advancing carousel.
- Type: Archivo and IBM Plex Mono. Paper `#f1f2f0`. Blue `#1b4ff0` is a hover color on the shell.
- Door colors: research navy `#0f2137`, current work slate `#35506b`, explore green-charcoal `#3e4a45`, writing rust `#a3461f`.

## Provisional

Narrow screens, at 960px and below. The rail collapses to a bar (portrait, name, menu). Hovering the bar, or using the menu button, opens the rest of the navigation over the page. On the research overview the two umbrellas stack, and the four programs stack under them. This is acceptable for now. Jonathan wants to come back and tweak the narrow rail. Do not treat the current narrow treatment as locked.

## In the working copy

- Left rail on every page, homepage doors, and the research overview.
- Placeholder pages for explore, writing, and current projects.
- Publications and CV keep their previous content inside the rail.
- Local gem updates so the site serves on Ruby 3.3 (Jekyll 4.4.1, bibtex-ruby 6.2.0). `Gemfile.lock` stays gitignored.

## Not started

- Current projects (37a), publications (32a), and writing (20a) as designed pages.
- Real explore demos.
- A public staging URL.

## Next

1. When asked, build current projects to the locked 37a design.
2. Later, revisit the narrow-screen rail.

## Leave behind

- The old research page of work-in-progress tiles. `/research/` is the overview. Project lists belong on current projects.
- A research submenu that starts closed on a research page. Research pages show overview and current projects as soon as they load.
- A research submenu that closes as soon as the pointer leaves. Once opened, it stays for that page.
- The September staging branch’s top navigation. The shell is a left rail.
- Publishing from `redesign`. GitHub Pages deploys from `master` only.

## Sources

- Visual decision trail: `CLAUDE.md` in the October handoff folder.
- Content architecture: `handoffs/website-redesign-2026-09-08/project-status/STATUS.md`. That briefing still governs what may be public. Its homepage layout is retired.
- Research overview copy and behavior: the `R26` data and 35a board in the October canvas.
- How to update the overview and bibliography: `project-status/EDITING.md`.
