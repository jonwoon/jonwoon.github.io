# Jonathan Woon site redesign

Last updated: 2026-12-20. Evidence cutoff: local branch `december` in `/Users/WOON/Projects/jonwoon.github.io`, commit `63a7a24` plus uncommitted type-size changes. Preview is at http://127.0.0.1:4000. Nothing from `redesign` or `december` has been pushed. The live site is unchanged.

## Summary

The December 2026 design is now the local site. October records remain the content source: bibliography, program assignments, research essays, working-paper notes, and writing. Pages are generated from those records. Jonathan accepted the larger type scale. Next work is page-by-page layout adjustments and a local editor for site text and paper inventory. The live GitHub Pages site still deploys from `master` only.

## Objective

Rebuild the public site in the December design, fill it with the settled October, CV, and live-about content, and leave a clear list of remaining owner work. Publish only when Jonathan asks.

## Current phase

A local December preview is in place on `december`. Home, bio, research, program, publications, work in progress, paper, writing, CV, teaching, and leadership pages render. Teaching and leadership are placeholders. The December rebuild is committed as `63a7a24`. The accepted type scale is in the local preview and is not committed. Layout adjustments and a content editor have not started.

## Confirmed

Repository:

- `redesign` is frozen at `3719190`.
- `december` is the working branch. The December rebuild is commit `63a7a24`.
- Do not push, merge, or edit the live site until Jonathan asks.
- October data stays canonical. December pages are generated from it. There is no separate `_papers` collection.

Design:

- Sticky navy top bar. Nav: bio, research, publications, writing, cv, ···.
- The ··· menu holds teaching and leadership placeholders.
- CV opens the October 2026 PDF.
- Source Serif 4 and IBM Plex Mono are self-hosted.
- Phone layout is one column, captioned door photos, and a single menu button.
- Jonathan accepted the larger type scale on 2026-12-20. Nav 16.5px, name 24px, home headline 44px, page titles 42px, body and ledes 20.5px, card titles 22px, card text 17px, footer and mono labels 15px. Layout width stays 1120px.

Content:

- Home headline: People disagree. I study what politics does with that.
- Home and bio opening use the December lede.
- Research lede uses the December copy. Program questions and essays start from the later October revisions.
- Each published article has one main program from `_data/publications.yml`. Secondary programs: HWW:2011, Woon:2012, and Woon:2014 are Power with Rules; MinozziWoon:2016 is Rules with Truth.
- Work in progress is the 11 October 2026 CV manuscripts plus Just a Meme? and Religious Compassion.
- Working-paper titles follow the CV, except Religious Compassion keeps the October title and the meme paper uses “Just a Meme? When Official Communication Disrespects.”
- Bio uses the live about paragraphs plus CV appointments, education, and editorial service.
- Portrait currently uses the December illustration.

## Provisional

- Layout adjustments will be made page by page after Jonathan provides the list.
- A local dashboard editor is wanted for site text, paper inventory, and status tracking. It should write the existing source files. It is not started.
- Asymmetric Partisan Perceptions is assigned to Power, Contested until Jonathan confirms.
- Program breadcrumbs name the area, which has no page of its own.
- Door pictures are temporary handoff images, not fitted to the door proportions.
- Awareness and Fairness is the only paper with plain-language sections.

## Remaining owner work

1. Provide the page and template layout adjustments.
2. Make door images fitted to the door proportions.
3. Choose illustration or photo for the portrait.
4. Edit the October program essays, bio, and the work-in-progress closing copy.
5. Write plain-language sections for the other papers.
6. Replace the two templated 2025 abstracts: BurdeaWoon:2025 and MinozziWoon:2025.
7. Write teaching and leadership pages.
8. Confirm which working-paper PDFs may be public before any release.
9. Confirm the program for Asymmetric Partisan Perceptions.
10. Add abstracts for Voting as Fighting and Beyond Equilibrium.
11. Decide whether program breadcrumbs should keep the area name or drop to Research.
12. Design the phone layout more fully if the current one-column treatment is not enough.

## Leave behind

- The October left-rail shell.
- Publishing from `redesign` or `december`.
- Replacing `papers.bib` with a new `_papers` collection.
- Treating the Claude Design artboard as the size of the live browser page.
- Editing site copy by hand in YAML as the long-term workflow.

## Sources

- December design: `/Users/WOON/Library/CloudStorage/Dropbox/website/handoffs/woon-site-handoff`.
- October content: `_bibliography/papers.bib`, `_data/*.yml`, `_wip/`.
- Live about copy: Dropbox live checkout `_pages/about.md`.
- CV: `assets/pdf/jonathan.woon.10.2026.pdf`.
