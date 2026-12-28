# Jonathan Woon site redesign

Last updated: 2026-12-28. Evidence cutoff: local branch `december` in `/Users/WOON/Projects/jonwoon.github.io`, commit `837524c`, plus the uncommitted Leadership navigation, invitation, introduction, and card-title updates, the Research card-and-link placement update, the later Leadership spacing and invitation-copy update, the Leadership hashchange fix, the Work in progress regrouping, the Research list-link spacing update, the later Work in progress label and list-row update, the later Work in progress title, description, and default-collapse update, and the Teaching course-list update. Preview is at http://127.0.0.1:4000. The local editor is at http://127.0.0.1:4001. `december` has no upstream, and nothing from `redesign` or `december` has been pushed. The live site is unchanged.

## Summary

The December 2026 design is the local site. October records remain the content source. Leadership, Interactives, the later Bio updates, and the December 2026 working-paper PDFs are committed as `837524c`. Uncommitted work now restyles the Leadership navigation and invitation box, shortens the introduction, centers the invitation text, and keeps each card title in the same place. Sequential reading uses unboxed chevrons around the counter. Browsing uses an understated “Browse” control with the caret on the left, a shuffle Random button, and dropdown titles that include the bird’s common name. The invitation box is pale sage `#E8EBE3`. Card notes now sit directly under the titles, the two navigation rows are closer together, and the first invitation line reads “I sometimes expand on these ideas at The Reflective Wren,” with the publication name in italics. Changing the URL fragment now updates the reflection without a reload. On Research, the four theme cards are the primary way in, each title has a quiet right-facing arrow, and “See what I’m working on now” and “See all publications” sit in a centered row below the grid, with no middle dot and a 22px gap between them. Work in progress now puts Explore my research themes and See all publications under the title, Read about my current research directions under the lede, and the 13 projects in three expandable sections. History, inequality, and justice starts open. Beliefs and behavior and Modeling politics start closed. Those list rows show a semi-bold title and a one-line description, with coauthors first when there are any. On Teaching, the undergraduate column is wider so the capstone titles fit on one line, and Business, Politics, and Public Policy is no longer listed. The live GitHub Pages site still deploys from `master` only.

## Objective

Rebuild the public site in the December design, fill it with the settled October, CV, and revised copy, and leave a clear list of remaining owner work. Publish only when Jonathan asks.

## Current phase

A local December preview is in place on `december`. The filled site through `837524c` is committed. The Leadership navigation, invitation, introduction, and card-title updates are in the working tree and visible at http://127.0.0.1:4000/leadership/. The Research card-and-link placement update is visible at http://127.0.0.1:4000/research/. The later Leadership spacing and invitation-copy update, and the hashchange fix, are visible at http://127.0.0.1:4000/leadership/. The Work in progress regrouping, the later label and list-row update, and the later title, description, and default-collapse update are visible at http://127.0.0.1:4000/work-in-progress/. The Research list-link spacing update is visible at http://127.0.0.1:4000/research/. The Teaching course-list update is visible at http://127.0.0.1:4000/teaching/. The editor runs at http://127.0.0.1:4001.

## Confirmed

Repository:

- `redesign` is frozen at `3719190`.
- `december` is the working branch. The December rebuild is `63a7a24`. The type scale is `4a55181`. The page tweaks are `82ca431`. The local editor is `8b0c755`. The filled December site is `0a4e672`. Leadership, Interactives, the later Bio updates, and the December 2026 working-paper PDFs are `837524c`.
- Do not push, merge, or edit the live site until Jonathan asks.
- October data stays canonical. December pages are generated from it. There is no separate `_papers` collection.
- Publication metadata, scholarly abstracts, and DOIs stay as recorded. Program assignments in `_data/publications.yml` include the three later reassignments. Published PDF paths come from the Writing Corpus.

Design:

- Sticky navy top bar. Nav: bio, research, publications, writing, ···, cv. CV stays at the right.
- The ··· menu holds teaching, leadership, and interactives. If `nav.more` is empty, the ··· control is omitted.
- CV opens the October 2026 PDF in a new tab.
- Source Serif 4 and IBM Plex Mono are self-hosted.
- Phone layout is one column, captioned door photos, and a single menu button.
- Desktop homepage doors keep the hover labels. Jonathan does not want persistent captions on those banners.
- Jonathan accepted the larger type scale on 2026-12-20. Nav 16.5px, name 24px, home headline 44px, page titles 42px, body and ledes 20.5px, card titles 22px, card text 17px, footer and mono labels 15px. Layout width stays 1120px.
- Publications and work in progress use list rows on the page background. Each list is bounded by a rule above the first row and a rule below every row. Row color changes only on hover or keyboard focus. Publications show the year, journal, title, and authors on every row. The journal column shows only the journal. Work in progress shows a semi-bold title and a one-line description, with no draft date. Coauthors come first in that description so they stay visible. Each row keeps extra space between the description and the Abstract or PDF links. Phone stacks each row.
- Work-in-progress links are Abstract, then PDF when a public draft exists. Abstract replaces the one-line description with the abstract. More is gone.
- On Work in progress, Explore my research themes and See all publications sit under the page title. Read about my current research directions sits under the lede and jumps to Why this direction and Where it’s going. That in-page jump leaves the destination below the sticky top bar.
- Work in progress groups the projects into three expandable sections: History, inequality, and justice; Beliefs and behavior; and Modeling politics. History, inequality, and justice starts open. Beliefs and behavior and Modeling politics start closed. Each section heading uses plus when closed and minus when open.
- Why this direction and Where it’s going have no rule above them. There is extra space between the work-in-progress list and those sections. Consecutive paragraphs in those sections have extra space between them.
- Publications sort and group controls have space below them and between wrapped lines. Group by program keeps the same list rows, including a filtered program view. Phone stays one column.
- On pages shorter than the window, leftover space is split 1 part above the content and 2 parts below. Long pages keep the usual top padding.
- Paper figures are native HTML/SVG. Reference PNGs were used as visual specifications, not published as images.
- Program pages show the organizing question across the full width above the essay and papers, then the take, then a rule, then the essay and papers.
- Program pages label the sidebar “Papers discussed,” link numbered citation superscripts to the matching papers, and end with navigation among the four programs.
- On program pages, the sidebar and All papers in this program put the year first, then the journal. The sidebar venue starts on its own line under the title. Working papers show `year · working paper` when a manuscript year is known, and `working paper` when it is not. Status labels such as Revise and resubmit stay off those program lists. Paper pages still use the fuller status line.
- Program essay citation superscripts join multiple numbers with commas and no extra space, as in `1,2,3`.
- Working-paper pages show the research question at the top of the content, under the title. The question is no longer inside the abstract or the Awareness and Fairness “What is this study about?” section.
- Connected work on paper pages lists a working paper by its short title and “working paper.”
- On paper pages, the abstract heading reads “Read the abstract” when closed and “Abstract” when open.
- Paper-page disclosure markers use plus when closed and minus when open. “How was the study conducted?” stays closed by default.
- The teaching page has one rule above the undergraduate and graduate course lists, with the usual block spacing under that rule. On desktop the undergraduate column is wider so each capstone title fits on one line. Phone still stacks the two lists.
- The Writing page names The Reflective Wren and labels the essay shelf “Selected essays.”
- Leadership is an illustrated-book spread for Leadership, Bird by Bird: observation on the left, reflection on the right, stacked on phone. The page keeps the standard site background. The book spread is `#FAF7ED`, with a subtle `#D8D3C6` outer border, no shadows, and no rounded corners. A `#D8D3C6` divider separates the two sides. Bird illustrations are `#485647`. Reflection text is `#302F29`. Secondary text is `#66705E`. The page title is italic. The first introduction paragraph sits under the title at full width. The last two introduction paragraphs sit in a pale sage invitation box, `#E8EBE3`, at 80% of the content width on desktop, with 28px padding. Phone uses the full content width, 24px padding, and natural wrapping. Invitation text is 17.5px serif, slightly smaller than the 19.5px reflections, centered, with balanced wrapping on desktop. The first invitation line reads “I sometimes expand on these ideas at The Reflective Wren,” with The Reflective Wren italicized and linked to `/writing/`. The invitation to correspond links to mailto:woon@pitt.edu. Each spread kicker uses the Mixam form, such as “No. 001 — Red-tailed Hawk,” and sits at the upper right of the reflection side. The scientific name and natural-history note sit under the illustration. The scientific name is italic. Illustrations keep the Mixam pocket sizes. The reflection title is left-aligned with the note, with no decorative rule, and sits in the same place on every card. The note sits directly under the title, without a reserved blank line. Notes are 19.5px. Desktop panels are 348px tall. Sequential reading uses unboxed chevrons flanking a `1 / 52` counter, with no cream backgrounds or borders. The browse row sits close under that counter. Browsing uses an understated “Browse” text control with the caret on the left; the closed label stays “Browse” after a card is chosen. Random uses a shuffle symbol. Dropdown titles include the bird’s common name in parentheses, as in “1. What’s your why? (Red-tailed Hawk).” Left and right arrow keys still change reflections. Changing the URL fragment, including from `#1` to `#51`, updates the card without a reload. Dropdown titles restore the missing spaces from imported line breaks, as in “Email is my love language.” The Leadership page does not show an attribution or a flipbook link. The original flipbook remains at `/wren-and-reflection/`.
- Research uses the four theme cards as the primary way of exploring the work. Each card title has a subtle right-facing arrow. “See what I’m working on now” and “See all publications” sit below the grid in a centered row, with arrows and a 22px gap, and with no middle dot between them. Phone stacks those two links.
- Interactives is a short gallery plus the existing 1D candidate-competition model and 2D spatial-voting model, restyled to the site. Crossover Voting and NOMINATE are not on the first Interactives page.
- User-facing apostrophes and quotation marks are curly. YAML, HTML, JavaScript, and Ruby syntax quotes stay straight. Bib titles and abstracts are curled when pages are generated.
- Homepage doors now use tall images fitted to the door proportions. Phone doors are taller so those images remain readable.

Content:

- Home headline: People disagree. I study the politics of navigating differences.
- Home, research, publications, work in progress, writing, and teaching use the December 21 handoff copy, with the later Writing lede naming The Reflective Wren. The Bio lede is now only “I’m a professor of political science at the University of Pittsburgh,” with University of Pittsburgh linked to https://www.pitt.edu/. The homepage lede still uses the full December 21 paragraph. On the Bio page, my recent work links to `/work-in-progress/`, Department of Political Science links to https://www.polisci.pitt.edu/, the nature of leadership links to `/leadership/`, and essays for a wider audience links to `/writing/`. Appointments, Education, and Editorial sit under the portrait, with each label above its text.
- Bio education is S.B. in Political Science, MIT, 2000.
- Program questions, takes, narratives, and featured-paper lists follow the handoff. Featured papers are selected for the narrative, not as a complete program roster.
- Program takes are displayed as substantive answers to each program's organizing question.
- Each published article has one main program from `_data/publications.yml`. Woon:2007 is Democracy’s Rules. MinozziWoon:2013 is Truth, Mediated. Secondary programs: HWW:2011, Woon:2012, and Woon:2014 are Power with Rules; MinozziWoon:2016 is Truth with Rules.
- Work in progress is the 11 October 2026 CV manuscripts plus Just a Meme? and Religious Compassion. The project list stays above Why this direction and Where it's going.
- Working-paper titles follow the CV, except Religious Compassion keeps the October title and the meme paper uses “Just a Meme? When Official Communication Disrespects.”
- Teaching lists the handoff undergraduate and graduate courses, except Business, Politics, and Public Policy, which Jonathan asked to remove.
- Leadership uses 52 cards and bird illustrations. The introduction is Jonathan’s shortened copy: “These notes are invitations to think about the practice of leadership. They began as reminders to myself, a way of distilling what I’ve learned and keeping in mind the principles I’ve tried to live by.” The first paragraph sits under the title. The invitation “I sometimes expand on these ideas at The Reflective Wren” and the invitation to write sit under the reader, and both contain links.
- Interactives currently offers Candidate competition and Spatial voting in two dimensions, using the existing Dropbox apps in `website/apps`.
- Portrait currently uses the December illustration, recropped for the homepage door and the bio page.
- Homepage research door uses `website/materials/Mosaic-topped research path in watercolor.png`.
- Homepage writing door uses the updated Reflective Wren by the Pond image from `website/materials`.
- Awareness and Fairness keeps its existing plain-language copy and native figure.
- Five further papers have plain-language sections and figures: Woon:2008, KW:2014, Woon:2018, Veracity Judgments, and Path-Independent Justice.
- Published papers without plain language show the abstract once. The first sentence is not repeated in italics above it.
- The flipbook remains at `/wren-and-reflection/`. The QR asset encodes `https://wrenandreflection.com`, which redirects to `https://jonwoon.github.io/wren-and-reflection/` and returns 200.

PDFs:

- The October 2026 CV is at `assets/pdf/jonathan.woon.10.2026.pdf`.
- All 29 published papers have local PDFs in `assets/pdf/papers/`, copied from `/Users/WOON/Library/CloudStorage/Dropbox/Research/Writing Corpus/Papers`. Publication list rows and published paper pages link those files.
- Five working papers have public draft PDFs: Awareness and Fairness, Who Sees Racism, Veracity Judgments, Path-Independent Justice, and Beyond Equilibrium. Path-Independent Justice and Beyond Equilibrium use the December 2026 drafts.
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
- The editor does not yet edit the new published-paper plain-language sections in `_data/paper_pages.yml`, Leadership, or Interactives.

## Provisional

- Asymmetric Partisan Perceptions is assigned to Power, Contested until Jonathan confirms.
- The Work in progress grouping currently puts six justice-program papers in History, inequality, and justice; Belief elicitation, Veracity judgments, Second order beliefs, Party norms prevail, Voting as fighting, and Asymmetric partisan perceptions in Beliefs and behavior; and Beyond Equilibrium alone in Modeling politics. Jonathan gave the section titles and the 6/6/1 counts, not the paper-by-paper assignment.
- Program breadcrumbs name the area, which has no page of its own.
- Veracity Judgments still links the October 11, 2026 PDF. Later revision files dated October 26, 2026 exist in Dropbox.
- Publications links still sit on the author line so each row stays short. Jonathan has not confirmed that publications link placement.
- Awareness and Fairness still says pilot results show a shift from merit toward opportunity and repair.
- Religious Compassion still says reflecting on teachings of mercy reduces support for hardline immigration and humanitarian policies.
- Beyond Equilibrium still has no summary, so the work-in-progress list falls back to the research question.
- The Beyond Equilibrium PDF is titled “Computation and the Dynamics of Political Systems,” dated December 7, 2026. The site still uses the roster title.

## Remaining owner work

1. Choose illustration or photo for the portrait.
2. Write plain-language sections for the remaining papers.
3. Replace the two templated 2025 abstracts: BurdeaWoon:2025 and MinozziWoon:2025.
4. Confirm which remaining working-paper PDFs may be public, and whether Veracity Judgments should switch to the later draft.
5. Confirm the program for Asymmetric Partisan Perceptions.
6. Confirm the Work in progress grouping of the 13 projects.
7. Add abstracts for Voting as Fighting and Beyond Equilibrium.
8. Add manuscript dates for the working papers that do not yet have one if those dates are still needed in the records: Who Sees Racism, Religious Compassion, Belief Elicitation, Second Order Beliefs, Party Norms Prevail, Voting as Fighting, and Asymmetric Partisan Perceptions. The work-in-progress list no longer shows dates.
9. Decide whether program breadcrumbs should keep the area name or drop to Research.
10. Design the phone layout more fully if the current one-column treatment is not enough.
11. Confirm the publications link placement.
12. Confirm the Awareness and Fairness, Religious Compassion, and Beyond Equilibrium list wording.
13. Decide whether Crossover Voting or NOMINATE should join Interactives later.
14. Review the uncommitted Leadership navigation, invitation, introduction, card-title, spacing, invitation-copy, and hashchange updates, the Research card-and-link placement and list-link spacing updates, and the Work in progress regrouping, later label and list-row update, later title, description, and default-collapse update, and the Teaching course-list update, then say when to commit.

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
- Clamping work-in-progress descriptions, or keeping More on those rows.
- Leaving program citation numbers unlinked.
- Adding persistent captions to the desktop homepage doors.
- Opening “How was the study conducted?” by default.
- Building an elaborate museum framework for the first Interactives page.
- Replacing the original flipbook at `/wren-and-reflection/`.
- Showing draft dates on the work-in-progress list.
- Keeping the flipbook preface on the Leadership page.
- Showing the scientific name under the Leadership illustration.
- Leaving the Leadership introduction as a placeholder, with “Jon Woon” and the original flipbook link on that page.
- Keeping the Leadership cards on cream paper, with a square select, a roman page title, and a uniform illustration size.
- Showing the common name under the Leadership illustration.
- Keeping the Leadership reader as a bordered off-white card, with a centered title, decorative rule, bird fact on the text side, 16.4px notes, 460px panels, and “< previous” / “next >” text controls.
- Warming the whole Leadership page background, removing the book’s outer border, and putting the card number and bird name under the illustration.
- Keeping boxed cream Previous, Next, Random, and dropdown controls on the Leadership page.
- Letting the Leadership browse dropdown change its closed label to the selected card.
- Keeping the longer Leadership introduction that began “These notes began as reminders to myself.”
- Leaving the Leadership invitation text left-aligned.
- Putting the Leadership browse caret on the right, or using “Browse reflections” as the closed label.
- Letting Leadership card titles shift with the length of the note.
- Keeping the Research work-in-progress and publications links beside the lede, above the four theme cards.
- Reserving a blank second line under one-line Leadership card titles.
- Keeping the longer Leadership invitation that began “I explore some of these themes at greater length.”
- Leaving Leadership hash changes inert until the page is reloaded.
- Keeping Work in progress as one ungrouped list, with Why this direction as the only in-page link under the lede.
- Keeping the middle dot between the two Research list links.
- Keeping Back to research, All publications, Current projects, and Research directions as the Work in progress page links.
- Removing project descriptions from the work-in-progress list rows.
- Leaving all three Work in progress sections open by default.
- Keeping work-in-progress paper titles at the heavier 600 weight.
- Keeping Business, Politics, and Public Policy on the Teaching page.
- Leaving the Teaching columns equal when that wraps the longer capstone titles.

## Sources

- December design: `/Users/WOON/Library/CloudStorage/Dropbox/website/handoffs/woon-site-handoff`.
- December 21 copy handoff: `/Users/WOON/Documents/Codex/2026-12-20/new-chat-3/outputs/woon-website-working-copy.md`.
- October content: `_bibliography/papers.bib`, `_data/*.yml`, `_wip/`.
- CV: `assets/pdf/jonathan.woon.10.2026.pdf`.
- Published PDFs: `/Users/WOON/Library/CloudStorage/Dropbox/Research/Writing Corpus/Papers`.
- Homepage door images: `/Users/WOON/Library/CloudStorage/Dropbox/website/materials/Mosaic-topped research path in watercolor.png` and `Reflective Wren by the Pond.png`.
- Leadership: `/Users/WOON/Library/CloudStorage/Dropbox/Creative/Leadership Maxims`.
- Mixam print cards: `/Users/WOON/Library/CloudStorage/Dropbox/Creative/Leadership Maxims/output/chapbook/mixam/expanded_personal_pocket_satin_026`.
- Interactives: `/Users/WOON/Library/CloudStorage/Dropbox/website/apps`.
- Editor: `tools/editor/`.
- Flipbook QR: `/Users/WOON/Library/CloudStorage/Dropbox/Creative/Leadership Maxims/assets/qrcode_wrenandreflection.svg`.
