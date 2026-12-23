# Jonathan Woon site redesign

Last updated: 2026-12-22. Evidence cutoff: local branch `december` in `/Users/WOON/Projects/jonwoon.github.io`, commit `8b0c755`, plus uncommitted copy, figure, program-assignment, punctuation, PDF, homepage-image, publications/WIP list, program-page venue, paper-page, and teaching-page updates. Preview is at http://127.0.0.1:4000. The local editor is at http://127.0.0.1:4001. Nothing from `redesign` or `december` has been pushed. The live site is unchanged.

## Summary

The December 2026 design is the local site. October records remain the content source. Jonathan accepted the larger type scale, and that change is committed as `4a55181`. Page tweaks are committed as `82ca431`. The local editor is committed as `8b0c755`. The December 21 ChatGPT copy handoff is applied locally: page ledes, bio, program essays, teaching courses, and five exemplar paper pages with native figures. Awareness and Fairness is unchanged. Jonathan then confirmed three publication program assignments and asked that program takes be shown. Program pages now put the organizing question across the full width, then the take, then a rule, then the essay and papers. User-facing punctuation is curly. Published papers without plain language no longer repeat the first sentence of the abstract in italics. All 29 published papers now have local PDFs from the Writing Corpus. The homepage now uses the watercolor research door image and the wren door image, and the portrait is recropped for the door and the bio page. Publications and work in progress now use short list rows instead of cards. Program paper lists now put the year first, then the journal, with the venue on its own line under the title. Working papers on those lists show the year and “working paper.” Multi-number citation superscripts sit close together. Paper pages now put a working paper’s question at the top of the content, show connected working papers as title and “working paper,” and change the abstract heading from “Read the abstract” to “Abstract” while that section is open. The teaching page keeps one rule above the course lists and less space between that rule and the lists. The copy, figure, assignment, take, punctuation, PDF, image, list, program-page, paper-page, and teaching-page work is not committed. The live GitHub Pages site still deploys from `master` only.

## Objective

Rebuild the public site in the December design, fill it with the settled October, CV, and revised copy, and leave a clear list of remaining owner work. Publish only when Jonathan asks.

## Current phase

A local December preview is in place on `december`. The accepted type scale, the first page tweaks, and the local editor are committed. The December 21 copy and figure update, the three program reassignments, the program question-and-take layout, curly punctuation, the abstract-repeat fix, the published PDFs, the new homepage images, the publications and work-in-progress lists, the program-page venue and superscript updates, the paper-page question, connected-work, and abstract-heading updates, and the teaching-page spacing update are in the working tree and visible at http://127.0.0.1:4000. The editor runs at http://127.0.0.1:4001.

## Confirmed

Repository:

- `redesign` is frozen at `3719190`.
- `december` is the working branch. The December rebuild is `63a7a24`. The type scale is `4a55181`. The page tweaks are `82ca431`. The local editor is `8b0c755`.
- Do not push, merge, or edit the live site until Jonathan asks.
- October data stays canonical. December pages are generated from it. There is no separate `_papers` collection.
- Publication metadata, scholarly abstracts, and DOIs were left unchanged in the copy update. Program assignments in `_data/publications.yml` were later updated for three papers. Published PDF paths were later added from the Writing Corpus.

Design:

- Sticky navy top bar. Nav: bio, research, publications, writing, ···, cv. CV stays at the right.
- The ··· menu holds teaching and leadership. If `nav.more` is empty, the ··· control is omitted.
- CV opens the October 2026 PDF in a new tab.
- Source Serif 4 and IBM Plex Mono are self-hosted.
- Phone layout is one column, captioned door photos, and a single menu button.
- Jonathan accepted the larger type scale on 2026-12-20. Nav 16.5px, name 24px, home headline 44px, page titles 42px, body and ledes 20.5px, card titles 22px, card text 17px, footer and mono labels 15px. Layout width stays 1120px.
- Publications and work in progress use list rows on the page background. Each list is bounded by a rule above the first row and a rule below every row. Row color changes only on hover or keyboard focus. Publications show the year, journal, title, and authors on every row. The journal column shows only the journal. Work in progress shows the latest draft month and year, then the title and a one-line description. Coauthors come first in that description so they stay visible. Phone stacks each row.
- Work-in-progress links are Abstract, then PDF when a public draft exists, then More. Abstract replaces the description with the abstract. More expands the description.
- Why this direction and Where it’s going have no rule above them. Consecutive paragraphs in those sections have extra space between them.
- Publications sort and group controls have space below them and between wrapped lines. Group by program keeps the same list rows, including a filtered program view. Phone stays one column.
- On pages shorter than the window, leftover space is split 1 part above the content and 2 parts below. Long pages keep the usual top padding.
- Paper figures are native HTML/SVG. Reference PNGs were used as visual specifications, not published as images.
- Program pages show the organizing question across the full width above the essay and papers, then the take, then a rule, then the essay and papers.
- On program pages, the sidebar and All papers in this program put the year first, then the journal. The sidebar venue starts on its own line under the title. Working papers show `year · working paper` when a manuscript year is known, and `working paper` when it is not. Status labels such as Revise and resubmit stay off those program lists. Paper pages still use the fuller status line.
- Program essay citation superscripts join multiple numbers with commas and no extra space, as in `1,2,3`.
- Working-paper pages show the research question at the top of the content, under the title. The question is no longer inside the abstract or the Awareness and Fairness “What is this study about?” section.
- Connected work on paper pages lists a working paper by its short title and “working paper.”
- On paper pages, the abstract heading reads “Read the abstract” when closed and “Abstract” when open.
- The teaching page has one rule above the undergraduate and graduate course lists, with the usual block spacing under that rule.
- User-facing apostrophes and quotation marks are curly. YAML, HTML, JavaScript, and Ruby syntax quotes stay straight. Bib titles and abstracts are curled when pages are generated.
- Homepage doors now use tall images fitted to the door proportions. Phone doors are taller so those images remain readable.

Content:

- Home headline: People disagree. I study the politics of navigating differences.
- Home, bio, research, publications, work in progress, writing, and teaching use the December 21 handoff copy.
- Bio education is S.B. in Political Science, MIT, 2000.
- Program questions, takes, narratives, and featured-paper lists follow the handoff. Featured papers are selected for the narrative, not as a complete program roster.
- Program takes are displayed as substantive answers to each program's organizing question.
- Each published article has one main program from `_data/publications.yml`. Woon:2007 is Democracy’s Rules. MinozziWoon:2013 is Truth, Mediated. Secondary programs: HWW:2011, Woon:2012, and Woon:2014 are Power with Rules; MinozziWoon:2016 is Truth with Rules.
- Work in progress is the 11 October 2026 CV manuscripts plus Just a Meme? and Religious Compassion. The project list stays above Why this direction and Where it's going.
- Working-paper titles follow the CV, except Religious Compassion keeps the October title and the meme paper uses “Just a Meme? When Official Communication Disrespects.”
- Teaching now lists the handoff undergraduate and graduate courses. Leadership remains a placeholder.
- Portrait currently uses the December illustration, recropped for the homepage door and the bio page.
- Homepage research door uses `website/materials/Mosaic-topped research path in watercolor.png`.
- Homepage writing door uses the updated Reflective Wren by the Pond image from `website/materials`.
- Awareness and Fairness keeps its existing plain-language copy and native figure.
- Five further papers now have plain-language sections and figures: Woon:2008, KW:2014, Woon:2018, Veracity Judgments, and Path-Independent Justice.
- Published papers without plain language show the abstract once. The first sentence is not repeated in italics above it.
- The flipbook remains at `/wren-and-reflection/`. The QR asset encodes `https://wrenandreflection.com`, which redirects to `https://jonwoon.github.io/wren-and-reflection/` and returns 200.

PDFs:

- The October 2026 CV is at `assets/pdf/jonathan.woon.10.2026.pdf`.
- All 29 published papers have local PDFs in `assets/pdf/papers/`, copied from `/Users/WOON/Library/CloudStorage/Dropbox/Research/Writing Corpus/Papers`. Publication list rows and published paper pages link those files.
- Four working papers have public draft PDFs: Awareness and Fairness, Who Sees Racism, Veracity Judgments, and Path-Independent Justice.
- Two extra corpus files were not added because they are not among the 29 published articles: Laboratory Tests of Formal Theory and Behavioral Inference, and the review of Clarke and Primo’s A Model Discipline.

Editor:

- The editor is local only. It is not part of the public site. Jekyll excludes `tools`.
- Start it with `bundle exec ruby tools/editor/server.rb`.
- It inventories 29 published papers and 13 working papers, with flags for missing or templated abstracts, missing plain language, unconfirmed programs, private PDFs, and missing files.
- It edits home, bio, research, publications, work in progress, writing, program essays, and paper records.
- Clicking a paper in the inventory collapses the paper list.
- Program essays are one text box. A blank line separates paragraphs. Highlighted cited text is marked `{text}[3]`, or `{text}[1, 2]` when a span cites more than one paper. The editor then lists those numbers so the matching papers can be chosen.
- Saves write `_bibliography/papers.bib`, `_data/*.yml`, `_wip/*.md`, and page front matter. A save changes the edited fields and leaves the rest of the file as it is.
- Each save is recorded in the History tab with the field changes and a diff of the source files. Undo last save restores the files from before that save.
- Export copy downloads `woon-site-copy.md`, one Markdown file with the page copy, program essays, and paper text. Import copy writes that file back. Keep the headings and `id:` lines when editing the file. Program essays in that file use the same `{text}[3]` markup.
- The editor does not yet edit the new published-paper plain-language sections in `_data/paper_pages.yml`.

## Provisional

- Asymmetric Partisan Perceptions is assigned to Power, Contested until Jonathan confirms.
- Program breadcrumbs name the area, which has no page of its own.
- Path-Independent Justice still links the August 31, 2026 PDF. Later drafts exist, including December 11 and December 21, 2026.
- Veracity Judgments still links the October 11, 2026 PDF. Later revision files dated October 26, 2026 exist in Dropbox.
- Publications links still sit on the author line so each row stays short. Jonathan has not confirmed that publications link placement.

## Remaining owner work

1. Choose illustration or photo for the portrait.
2. Write plain-language sections for the remaining papers.
3. Replace the two templated 2025 abstracts: BurdeaWoon:2025 and MinozziWoon:2025.
4. Write the leadership page.
5. Confirm which working-paper PDFs may be public before any release, and whether Path-Independent Justice and Veracity Judgments should switch to the later drafts.
6. Confirm the program for Asymmetric Partisan Perceptions.
7. Add abstracts for Voting as Fighting and Beyond Equilibrium.
8. Add manuscript dates for the working papers that do not yet have one: Who Sees Racism, Religious Compassion, Belief Elicitation, Second Order Beliefs, Party Norms Prevail, Voting as Fighting, Beyond Equilibrium, and Asymmetric Partisan Perceptions.
9. Decide whether program breadcrumbs should keep the area name or drop to Research.
10. Design the phone layout more fully if the current one-column treatment is not enough.
11. Confirm the publications link placement.
12. Provide any further page and template layout adjustments.
13. Review the uncommitted copy, figure, program-assignment, punctuation, PDF, homepage-image, list, program-page, paper-page, and teaching-page updates, then say when to commit.

## Leave behind

- The October left-rail shell.
- Publishing from `redesign` or `december`.
- Replacing `papers.bib` with a new `_papers` collection.
- Treating the Claude Design artboard as the size of the live browser page.
- Editing site copy by hand in YAML as the long-term workflow.
- Opening the CV in a PDF frame.
- Editing program essays as separate paragraph and citation fields.
- Importing the ChatGPT handoff Markdown into the site editor.
- Keeping program takes stored and hidden.
- Leaving Woon:2007 in Power, Contested, and MinozziWoon:2013 and MinozziWoon:2016 primarily in Democracy’s Rules.
- Repeating the first sentence of a published abstract in italics when the paper has no plain language.
- Leaving published papers without local PDFs.
- Using the temporary landscape door pictures.
- Using the navy ResearchImage.png on the homepage research door.
- Keeping publications and work in progress as cards.
- Alternating tinted bands on the publications and work-in-progress lists.
- Showing work-in-progress status or program on the list rows.
- Hiding repeated publication years, or putting a secondary program under the journal.
- Putting a separate section rule above the work-in-progress list or above Why this direction.
- Putting the program sidebar journal on the same line as the paper title.
- Spacing multi-number citation superscripts apart.
- Showing working-paper status labels on program lists.
- Putting the journal before the year on program paper lists.
- Listing connected working papers by question and short title.
- Keeping a working paper’s question inside the abstract section.
- Leaving the abstract heading as “Read the abstract” while the abstract is open.
- Keeping a second rule and extra space above the teaching course lists.

## Sources

- December design: `/Users/WOON/Library/CloudStorage/Dropbox/website/handoffs/woon-site-handoff`.
- December 21 copy handoff: `/Users/WOON/Documents/Codex/2026-12-20/new-chat-3/outputs/woon-website-working-copy.md`.
- October content: `_bibliography/papers.bib`, `_data/*.yml`, `_wip/`.
- CV: `assets/pdf/jonathan.woon.10.2026.pdf`.
- Published PDFs: `/Users/WOON/Library/CloudStorage/Dropbox/Research/Writing Corpus/Papers`.
- Homepage door images: `/Users/WOON/Library/CloudStorage/Dropbox/website/materials/Mosaic-topped research path in watercolor.png` and `Reflective Wren by the Pond.png`.
- Editor: `tools/editor/`.
- Flipbook QR: `/Users/WOON/Library/CloudStorage/Dropbox/Creative/Leadership Maxims/assets/qrcode_wrenandreflection.svg`.
