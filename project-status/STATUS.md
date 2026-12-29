# Jonathan Woon site redesign

Last updated: 2026-12-28. Evidence cutoff: live site https://jonwoon.github.io/, `master` `492861b`, `december` `f25dd4a`, and `gh-pages` `5873ba9` deployed from `master` `492861b`. Local preview is at http://127.0.0.1:4000. The local editor is at http://127.0.0.1:4001. Working tree is on `december`, with uncommitted mobile layout fixes plus the later nav, theme-label, and mobile-submenu changes. Unused Wren images remain untracked.

## Summary

The December 2026 design is the live public site. October records remain the content source. On 2026-12-28 Jonathan asked to publish. `december` was pushed, merged into `master`, and deployed. The merge kept the December CV page. The first deploy failed because GitHub’s current runner no longer offers Ruby 3.2.2; the workflow now uses Ruby 3.2.11. Interactives stay off the nav and the public site. `december` remains in place for Interactives testing and for the current mobile work.

Later on 2026-12-28 Jonathan asked for mobile-only fixes and for the desktop layout to stay as it is. Those fixes are in the local preview. They are not committed and not live. On phone, the homepage keeps three narrow doors side by side, Research groups each umbrella with its two theme cards, and the bill-sponsorship and presidential-primaries figures scroll inside the figure so the right-side results stay reachable. Desktop at 1280px still shows the two-column homepage, hover door labels, the original Research grid, the Bio two-column layout, side-by-side Leadership panels, and full-width paper figures.

Still later on 2026-12-28 Jonathan asked to call the four research areas themes, to put publications in the research submenu, to put teaching in the top nav, and to expand phone submenus by default. The local preview now reads bio, research, teaching, writing, ···, cv. Publications is in the research submenu with thematic overview and work in progress. Leadership remains under ···. Publications uses “Group by theme.” Theme pages say “All papers in this theme.” On phone, opening Menu shows the research submenu and the ··· submenu already expanded.

## Objective

Keep the public December site current, finish the remaining owner work, and use `december` for Interactives testing until those pages are ready. Review the local mobile, nav, and theme-label changes before any commit or live publish.

## Current phase

The December site is live at https://jonwoon.github.io/. `master` is `492861b`. `december` is `f25dd4a` and is the working branch. Local preview remains at http://127.0.0.1:4000. The editor runs at http://127.0.0.1:4001. The mobile, nav, and theme-label changes exist only in the uncommitted working tree.

## Confirmed

Repository:

- `redesign` is frozen at `3719190`.
- `master` is the live branch at `492861b`. It contains the December site merge `bf59a48` and the Ruby 3.2.11 deploy fix.
- `december` is the working branch at `f25dd4a`. It tracks `origin/december` and is kept for Interactives testing. The favicon, footer icons, page metadata, and unpublished Interactives pages are `9d722ba`. The paper-page dates, citations, renamed PDFs, and connected-work lists are `3f89b5d`.
- `gh-pages` is `5873ba9`, deployed from `master` `492861b` on 2026-12-28.
- Live deploys still come from `master` only. Do not delete `december`. Do not force-push.
- The Pages deploy workflow uses Ruby 3.2.11. Ruby 3.2.2 is no longer available on the current GitHub runner.
- October data stays canonical. December pages are generated from it. There is no separate `_papers` collection.
- Publication metadata, scholarly abstracts, and DOIs stay as recorded. Program assignments in `_data/publications.yml` include the three later reassignments. Published PDF paths come from the Writing Corpus.
- Jonathan asked on 2026-12-28 that mobile fixes leave the desktop layout unchanged. Publications layout and sorting, Work in Progress organization, Writing and Teaching content layouts, body typography and line spacing, and paper-page content hierarchy were left alone.

Design:

- Sticky navy top bar. Nav: bio, research, teaching, writing, ···, cv. CV stays at the right.
- Research opens a submenu like the ··· menu. The items are thematic overview, which goes to `/research/`, then work in progress, which goes to `/work-in-progress/`, then publications, which goes to `/publications/`. The labels are lowercase, like the rest of the nav. The research label itself still goes to `/research/`. Research is the current nav item on research, work-in-progress, publications, and paper pages. On desktop the submenu opens on hover or keyboard focus. On phone it stays open under research when the menu is open.
- Teaching is a top-level nav item. The ··· menu holds leadership. If `nav.more` is empty, the ··· control is omitted. On phone the ··· submenu is expanded when the menu opens.
- Interactives are off the nav and unpublished. `/interactives/`, `/interactives/candidate-competition/`, `/interactives/spatial-voting/`, and `/explore/` return the 404 page. The source files remain in the repo for later work.
- The footer keeps `woon@pitt.edu` as text. Scholar, ORCID, OSF, and LinkedIn use the old al-folio icons. OSF is `https://osf.io/hbyxj/`, from `osf_id` in `_config.yml`. LinkedIn is `https://www.linkedin.com/in/jonathan-woon-pitt`.
- The supplied favicon files are in use: 48×48 PNG, 150×150 PNG, 180×180 apple-touch icon, and a 48×48 `favicon.ico` made from the 48×48 PNG.
- Page metadata is implemented in the shared December layout. Titles use the page heading or paper title, then “Jonathan Woon.” Descriptions come from existing ledes, Bio and Leadership copy, reader questions, and program questions. Canonical, Open Graph, and Twitter tags are present on December pages.
- Jonathan confirmed on 2026-12-28 that the Publications description is “Published papers by Jonathan Woon,” and that Open Graph and Twitter tags use the bio portrait as the preview image.
- CV opens the October 2026 PDF in a new tab.
- Source Serif 4 and IBM Plex Mono are self-hosted.
- Phone layout is one column, captioned door photos, and a single menu button. The local mobile fixes keep that structure. Menu items are 44px tall. The breakpoint remains 860px, so 320px, 390px, and 768px all use the phone layout.
- Desktop homepage doors keep the hover labels. Jonathan does not want persistent captions on those banners.
- On phone, the homepage keeps the portrait, research illustration, and wren as three narrow vertical images side by side. Captions sit under the images and stay visible without hovering. The portrait no longer uses the desktop minimum height. The gap between the introductory copy and the images is tighter.
- Jonathan accepted the larger type scale on 2026-12-20. Nav 16.5px, name 24px, home headline 44px, page titles 42px, body and ledes 20.5px, card titles 22px, card text 17px, footer and mono labels 15px. Layout width stays 1120px.
- Publications and work in progress use list rows on the page background. Each list is bounded by a rule above the first row and a rule below every row. Row color changes only on hover or keyboard focus. Publications show the year, journal, title, and authors on every row. The journal column shows only the journal. Work in progress shows a medium-weight title, weight 500, and a short topic description, with no draft date. Category headings are semibold, weight 600. Coauthors come first in that description so they stay visible. Descriptions are 16px and muted. They stay on one line at ordinary desktop widths when space permits, and wrap on narrow screens rather than using an ellipsis. Each row keeps extra space between the description and the Abstract or PDF links. Phone stacks each row.
- Work-in-progress links are Abstract, then PDF when a public draft exists. Abstract leaves the short description and coauthors visible and places the full abstract below the row. Papers without an abstract have no Abstract control. Voting as Fighting now has an abstract and an Abstract control. More is gone.
- On Work in progress, Explore my research themes and See all publications sit under the page title. Read about my current research directions sits under the lede and jumps to Why this direction and Where it’s going. That in-page jump leaves the destination below the sticky top bar.
- On Publications, Explore my research themes and See my work in progress sit under the page title, in the same place as the Work in progress title links. The Publications page has no lede and no Google Scholar link in the header. Scholar remains in the footer.
- Work in progress groups the projects into three expandable sections: History, inequality, and justice; Beliefs and behavior; and Modeling politics. History, inequality, and justice starts open. Beliefs and behavior and Modeling politics start closed. Each section heading uses plus when closed and minus when open.
- Why this direction and Where it’s going have no rule above them. There is extra space between the work-in-progress list and those sections. Consecutive paragraphs in those sections have extra space between them.
- Publications sort and group controls sit closer under the title links. They still have space below them and between wrapped lines. Group by theme keeps the same list rows, including a filtered theme view. Phone stays one column.
- On pages shorter than the window, leftover space is split 1 part above the content and 2 parts below. Long pages keep the usual top padding.
- Paper figures are native HTML/SVG. Reference PNGs were used as visual specifications, not published as images.
- On phone, wide paper figures keep a readable width and scroll inside the figure. The bill-sponsorship and presidential-primaries figures use that treatment. Awareness and Fairness, Women Don’t Run, Veracity Judgments, and Path-Independent Justice scale to the column. At 768px the primaries figure fits without scrolling.
- Program pages show the organizing question across the full width above the essay and papers, then the take, then a rule, then the essay and papers.
- Program pages label the sidebar “Papers discussed,” link numbered citation superscripts to the matching papers, and end with navigation among the four programs.
- On theme pages, the sidebar and All papers in this theme put the year first, then the journal. The sidebar venue starts on its own line under the title. Working papers show `year · working paper`. All 13 working papers now have a manuscript date. All papers in this theme lists undated working papers first, then dated working papers, then published papers. Within each group, dated papers stay newest first, and undated papers are alphabetical by title. Status labels such as Revise and resubmit stay off those theme lists. Paper pages still use the fuller status line.
- Program essay citation superscripts join multiple numbers with commas and no extra space, as in `1,2,3`.
- On desktop, the paper header and question match the navigation content width. The abstract and body stay in the 820px reading column, including when the paper sections are closed. Pull quotes and connected work are 80% of that column, shifted right, with quote text and connected titles left-aligned. Phone drops those extra indents. The theme link above the title is a subdued breadcrumb, “Research / {program}.” The author byline is a serif line under the title, in the recorded order, including Jonathan on solo papers. Published papers use the BibTeX author order. Working papers use the `authors` list in the manuscript front matter when it is present; otherwise the byline is Jonathan Woon followed by the `with` names. Belief Elicitation records Daniel Banko, Valeria Burdea, and Jonathan Woon, in last-name order. Authors are not mixed into the mono PDF, publisher, and Cite links. Cite uses APSR author-date form: the first author is inverted, then the year, the title in quotation marks, and the journal or “Unpublished manuscript” with the manuscript date.
- A paper page shows one reader question under the byline. It is italic, 26px, regular weight, and blue, the same size as “What is this study about?” PDF, publisher, and Cite sit at the right of the year and journal. Cite expands the citation below and offers a copy icon. “More from {program}” is smaller, muted, and flush right, and it appears only when the page has no connected papers. Working papers use the question in `_data/working.yml`. All 29 published papers use the 2026-12-28 question in `_data/paper_pages.yml`. The first sentence of a scholarly abstract is not used as a question.
- Working-paper manuscript dates recorded on 2026-12-28: Awareness and Fairness, August 31, 2026; Who Sees Racism, October 11, 2026; Linking Past to Present, October 9, 2026; Path-Independent Justice, December 21, 2026; Just a Meme?, October 9, 2026; Religious Compassion, July 28, 2026; Belief Elicitation, October 18, 2026; Veracity Judgments, October 11, 2026; Second Order Beliefs, May 19, 2026; Party Norms Prevail, July 17, 2026; Voting as Fighting, July 27, 2026; Computation and the Dynamics of Political Systems, December 7, 2026; Asymmetric Partisan Perceptions, October 19, 2024. Paper pages show the month and year. The Work in progress list still omits dates.
- Paper pages do not show the Work in progress short description. Voting as Fighting shows its question and abstract. Paper pages omit the abstract section when no abstract is supplied. Pages with plain language keep “Read the abstract” collapsed; that heading reads “Abstract” when opened. Pages with only an abstract show it under “Abstract,” with no disclosure.
- Completed empirical plain-language pages use “What is this study about?”, “What were the results?”, and “How was the study conducted?”, open, open, and closed. Path-Independent Justice uses “What is the main argument?” and “How is the argument developed?” Awareness and Fairness does not show “Try it yourself.”
- Connected work lists at most four curated papers, by short title and year, or “working paper.” The Connected work heading and list appear only when at least one of those papers is listed. If none are listed, the page shows “More from {program}” instead. There is no generic recent-paper fallback. The link underlines on hover and keyboard focus.
- Paper-page disclosure markers use plus when closed and minus when open. “How was the study conducted?” stays closed by default.
- The 404 page uses the December header and footer. It does not redirect. The message is “Nothing to see here, folks. The page you’re looking for doesn’t seem to exist.” A Home page link sits under that message.
- The December site loads Google Analytics `G-4VSWFSSTB4` on pages that use the shared layout, including the 404 page.
- The teaching page has one rule above the undergraduate and graduate course lists, with the usual block spacing under that rule. On desktop the undergraduate column is wider so each capstone title fits on one line. Phone still stacks the two lists.
- The Writing page names The Reflective Wren and labels the essay shelf “Selected essays.”
- Leadership is an illustrated-book spread for Leadership, Bird by Bird: observation on the left, reflection on the right, stacked on phone. The page keeps the standard site background. The book spread is `#FAF7ED`, with a subtle `#D8D3C6` outer border, no shadows, and no rounded corners. A `#D8D3C6` divider separates the two sides. Bird illustrations are `#485647`. Reflection text is `#302F29`. Secondary text is `#66705E`. The page title is italic. The first introduction paragraph sits under the title at full width. The last two introduction paragraphs sit in a pale sage invitation box, `#E8EBE3`, at 64% of the content width on desktop, with 28px padding. Phone uses the full content width, 24px padding, and natural wrapping. Invitation text is 17.5px serif, slightly smaller than the 19.5px reflections, centered, with balanced wrapping on desktop. The first invitation line reads “I sometimes expand on these ideas at The Reflective Wren,” with The Reflective Wren italicized and linked to `/writing/`. The invitation to correspond links to mailto:woon@pitt.edu. Each spread kicker uses the Mixam form, such as “No. 001 — Red-tailed Hawk,” and sits at the upper right of the reflection side. The scientific name and natural-history note sit under the illustration. The scientific name is italic. Illustrations keep the Mixam pocket sizes. The reflection title is left-aligned with the note, with no decorative rule, and sits in the same place on every card. The note sits directly under the title, without a reserved blank line. Notes are 19.5px. Desktop panels are 348px tall. On phone the stacked illustration is capped at 220px tall so the reflection appears sooner. Sequential reading uses unboxed chevrons flanking a `1 / 52` counter, with no cream backgrounds or borders. The browse row sits close under that counter. Browsing uses an understated “Browse” text control with the caret on the left; the closed label stays “Browse” after a card is chosen. Random uses a shuffle symbol. Dropdown titles include the bird’s common name in parentheses, as in “1. What’s your why? (Red-tailed Hawk).” Left and right arrow keys still change reflections. Changing the URL fragment, including from `#1` to `#51`, updates the card without a reload. Dropdown titles restore the missing spaces from imported line breaks, as in “Email is my love language.” The Leadership page does not show an attribution or a flipbook link. The original flipbook remains at `/wren-and-reflection/`.
- Research uses the four theme cards as the primary way of exploring the work. Each card title has a subtle right-facing arrow. “See what I’m working on now” and “See all publications” sit below the grid in a centered row, with arrows and a 22px gap, and with no middle dot between them. Phone stacks those two links.
- Desktop Research keeps the two-column layout: Making Decisions Together and Making Sense of Politics on the first row, then Democracy’s Rules beside Truth, Mediated, then Power, Contested beside The Scope of Justice. On phone, each umbrella heading is immediately followed by its two theme cards.
- User-facing copy on the December pages uses “theme” for the four research areas. Internal YAML keys and filenames still use `program`.
- On phone, the Bio portrait is 200px wide. The narrative bio comes before Appointments, Education, and Editorial. Desktop keeps the larger portrait with credentials under it.
- On phone, the gap between a page title and the introductory text is 12px on Research, Bio, Writing, Teaching, and Work in Progress.
- Interactives is a short gallery plus the existing 1D candidate-competition model and 2D spatial-voting model, restyled to the site. Crossover Voting and NOMINATE are not on the first Interactives page.
- User-facing apostrophes and quotation marks are curly. YAML, HTML, JavaScript, and Ruby syntax quotes stay straight. Bib titles and abstracts are curled when pages are generated.
- Homepage doors now use tall images fitted to the door proportions. Desktop doors keep the 300px minimum height. Phone doors use a 2:3.15 aspect ratio so the three images stay readable side by side.

Content:

- Home headline: People disagree. The politics of navigating differences is what I study. On the usual desktop and phone widths the lines are “People disagree.”, “The politics of”, “navigating differences”, and “is what I study.”
- Home, research, work in progress, writing, and teaching use the December 21 handoff copy, with the later Writing lede naming The Reflective Wren. Publications no longer has a lede. The Bio lede is now only “I’m a professor of political science at the University of Pittsburgh,” with University of Pittsburgh linked to https://www.pitt.edu/. The homepage lede still uses the full December 21 paragraph. On the Bio page, my recent work links to `/work-in-progress/`, Department of Political Science links to https://www.polisci.pitt.edu/, the nature of leadership links to `/leadership/`, and essays for a wider audience links to `/writing/`. Appointments, Education, and Editorial sit under the portrait, with each label above its text.
- Bio education is S.B. in Political Science, MIT, 2000.
- Program questions, takes, narratives, and featured-paper lists follow the handoff. Featured papers are selected for the narrative, not as a complete program roster.
- Program takes are displayed as substantive answers to each program's organizing question.
- Each published article has one main program from `_data/publications.yml`. Woon:2007 is Democracy’s Rules. MinozziWoon:2013 is Truth, Mediated. Secondary programs: HWW:2011, Woon:2012, and Woon:2014 are Power with Rules; MinozziWoon:2016 is Truth with Rules.
- Work in progress is the 11 October 2026 CV manuscripts plus Just a Meme? and Religious Compassion. The project list stays above Why this direction and Where it's going.
- Working-paper titles follow the CV, except Religious Compassion keeps the October title, the meme paper uses “Just a Meme? When Official Communication Disrespects,” and papers with a public draft use the title on that draft. Party Norms Prevail now uses “Party Norms Prevail: Instrumental Voting and Resistance to Crossover Voting.” The former Beyond Equilibrium paper now uses “Computation and the Dynamics of Political Systems.”
- Teaching lists the handoff undergraduate and graduate courses, except Business, Politics, and Public Policy, which Jonathan asked to remove.
- Leadership uses 52 cards and bird illustrations. The introduction is Jonathan’s shortened copy: “These notes are invitations to think about the practice of leadership. They began as reminders to myself, a way of distilling what I’ve learned and keeping in mind the principles I’ve tried to live by.” The first paragraph sits under the title. The invitation “I sometimes expand on these ideas at The Reflective Wren” and the invitation to write sit under the reader, and both contain links.
- Interactives source pages remain in the repo, but they are unpublished until Jonathan says they are ready.
- Portrait currently uses the December illustration, recropped for the homepage door and the bio page.
- Homepage research door uses `website/materials/Mosaic-topped research path in watercolor.png`.
- Homepage writing door uses the updated Reflective Wren by the Pond image from `website/materials`.
- Six papers have plain-language sections and native figures: Awareness and Fairness, Woon:2008, KW:2014, Woon:2018, Veracity Judgments, and Path-Independent Justice. Where the opening repeated the reader question, it now starts with the existing motivation. Figure numbers and the illustrative-versus-observed notes are unchanged.
- Published papers without plain language show the scholarly abstract once, openly. BurdeaWoon:2025 and MinozziWoon:2025 now use the abstracts from their PDFs. Woon:2007 now says “urban-rural conflict,” matching its PDF. MinozziWoon:2013 still says “outlying aversion” because that wording is in the journal PDF.
- Connected-work lists from the 2026-12-28 table are recorded in `_data/paper_pages.yml`. The earlier lists for Woon:2008, KW:2014, Woon:2018, Veracity Judgments, and Path-Independent Justice are unchanged. On 2026-12-28 Jonathan confirmed connected-work lists for the other 11 working papers. Awareness and Fairness, Who Sees Racism, and Linking Past to Present list one another and Path-Independent Justice. Just a Meme? and Religious Compassion list each other. Belief Elicitation lists Online Belief Elicitation, Getting It Right, and Second Order Beliefs. Second Order Beliefs lists Veracity Judgments, Online Belief Elicitation, and Asymmetric Perceptions. Party Norms Prevail lists Primaries and Polarization, Electability Salience, and Trump Is Not a (Condorcet) Loser!. Voting as Fighting lists How Hard to Fight?, Computation and the Dynamics of Political Systems, and Primaries and Polarization. Computation and the Dynamics of Political Systems lists Voting as Fighting and Accountability and Retrospective Voting. Asymmetric Perceptions lists Macro-Dynamics of Partisan Advantage, Changes in Party Reputations, and Made in Congress?.
- The flipbook remains at `/wren-and-reflection/`. The QR asset encodes `https://wrenandreflection.com`, which redirects to `https://jonwoon.github.io/wren-and-reflection/` and returns 200.

PDFs:

- The October 2026 CV is at `assets/pdf/jonathan.woon.10.2026.pdf`.
- All 29 published papers have local PDFs in `assets/pdf/papers/`, copied from `/Users/WOON/Library/CloudStorage/Dropbox/Research/Writing Corpus/Papers`. Publication list rows and published paper pages link those files.
- Six working papers have public draft PDFs, and Jonathan confirmed on 2026-12-28 that all six stay public: Awareness and Fairness, Who Sees Racism, Veracity Judgments, Party Norms Prevail, Path-Independent Justice, and Computation and the Dynamics of Political Systems. Path-Independent Justice and Computation and the Dynamics of Political Systems use the December 2026 drafts. Party Norms Prevail uses the July 17, 2026 draft. Working-paper titles and abstracts for those public drafts follow the PDFs. Manuscript dates now exist for all 13 working papers. No private PDFs were added.
- Jonathan confirmed the PDF filenames on 2026-12-28, and they are now applied. Working papers use `Author.Keyword.MonYYYY.pdf`, except Who Sees Racism keeps `Woon.WhoSeesRacism.pdf` and Path-Independent Justice keeps `Woon.PathIndependentJustice.Dec2026.pdf`. The other public drafts are `Woon.AwarenessFairness.Aug2026.pdf`, `Woon.Veracity.Oct2026.pdf`, `ParkWoon.Crossover.Jul2026.pdf`, and `Woon.Computation.Dec2026.pdf`. Published papers use `Author.Keyword.Journal.Year.pdf`. Author last names are concatenated in paper order; papers with three or more authors use the first author plus `EtAl`. Journal abbreviations come from the bibliography `abbr` field, with `&` removed. Women Don't Run uses the bibliography year 2015. Bibliography and working-paper records point at the new files. The CV filename is unchanged.
- Two extra corpus files were not added because they are not among the 29 published articles: Laboratory Tests of Formal Theory and Behavioral Inference, and the review of Clarke and Primo’s A Model Discipline.

Editor:

- The editor is local only. It is not part of the public site. Jekyll excludes `tools`.
- Start it with `bundle exec ruby tools/editor/server.rb`.
- It inventories 29 published papers and 13 working papers, with flags for missing or templated abstracts, missing plain language, unconfirmed programs, private PDFs, and missing files.
- It edits home, bio, research, work in progress, writing, program essays, and paper records. The Publications page has no editable lede.
- Clicking a paper in the inventory collapses the paper list.
- Program essays are one text box. A blank line separates paragraphs. Highlighted cited text is marked `{text}[3]`, or `{text}[1, 2]` when a span cites more than one paper. The editor then lists those numbers so the matching papers can be chosen.
- Saves write `_bibliography/papers.bib`, `_data/*.yml`, `_wip/*.md`, and page front matter. A save changes the edited fields and leaves the rest of the file as it is.
- Each save is recorded in the History tab with the field changes and a diff of the source files. Undo last save restores the files from before that save.
- Export copy downloads `woon-site-copy.md`, one Markdown file with the page copy, program essays, and paper text. Import copy writes that file back. Keep the headings and `id:` lines when editing the file. Program essays in that file use the same `{text}[3]` markup.
- The editor can edit a paper’s reader question, short summary, plain-language sections, figure reference, and related-paper slugs. Those fields are stored in `_data/working.yml`, `_data/paper_pages.yml`, and the manuscript files. It does not edit Leadership or Interactives, and it does not embed figure markup.

## Provisional

- Asymmetric Partisan Perceptions is assigned to Power, Contested until Jonathan confirms.
- The Work in progress grouping currently puts six justice-program papers in History, inequality, and justice; Belief elicitation, Veracity judgments, Second order beliefs, Party norms prevail, Voting as fighting, and Asymmetric partisan perceptions in Beliefs and behavior; and Computation and the Dynamics of Political Systems alone in Modeling politics. Jonathan gave the section titles and the 6/6/1 counts, not the paper-by-paper assignment.
- Program breadcrumbs name the area, which has no page of its own.
- Veracity Judgments still links the October 11, 2026 PDF. Later revision files dated October 26, 2026 exist in Dropbox.
- Publications links still sit on the author line so each row stays short. Jonathan has not confirmed that publications link placement.
- Who Sees Racism is “revise and resubmit” in `_data/working.yml` and “under review” in `_wip/social-production-ignorance.md`. The paper page uses the working.yml status. The public draft does not state a review status.
- The mobile, nav, and theme-label changes are local only. Jonathan has not yet asked to commit or publish them.

## Remaining owner work

1. Choose illustration or photo for the portrait.
2. Write plain-language sections for the remaining papers.
3. Decide which remaining working-paper PDFs may be public, and whether Veracity Judgments should switch to the later October 26, 2026 draft.
4. Confirm the program for Asymmetric Partisan Perceptions.
5. Confirm the Work in progress grouping of the 13 projects.
6. Decide whether program breadcrumbs should keep the area name or drop to Research.
7. Review the local mobile, nav, and theme-label changes at http://127.0.0.1:4000, then say whether to commit them on `december` and whether to publish them live.
8. Confirm the publications link placement.
9. Review the reader questions now on the paper pages. The Work in progress descriptions were revised on 2026-12-28.
10. Finish the Interactives pages on `december` before making them public again. Decide later whether Crossover Voting or NOMINATE should join that page.

## Leave behind

- The October left-rail shell.
- Publishing from `redesign` or `december`. Live deploys come from `master`.
- Leaving the public site on the October al-folio design.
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
- Keeping the roster title “Beyond Equilibrium” after the public draft was retitled “Computation and the Dynamics of Political Systems.”
- Leaving Party Norms Prevail without its July 2026 public draft.
- Replacing the work-in-progress description with the abstract when Abstract opens.
- Clamping work-in-progress descriptions to one line with an ellipsis.
- Showing an empty Abstract control or section for Voting as Fighting.
- Showing the Work in progress short description on a paper page.
- Letting the paper reading column shrink when the sections are closed.
- Hiding the author byline on a paper page.
- Using a generic recent-paper list for Connected work.
- Showing “Try it yourself” on Awareness and Fairness before a playable version exists.
- Leaving the templated BurdeaWoon:2025 and MinozziWoon:2025 abstracts in place.
- Keeping the site-only “urban-rural confict” typo in Woon:2007.
- Keeping the homepage headline “People disagree. I study the politics of navigating differences.”
- Leaving research as a single nav link, with Work in progress reached only from the research page.
- Keeping the research submenu labels in title case.
- Keeping the Publications lede and the Google Scholar link in the Publications header.
- Keeping the Leadership invitation box at 80% of the content width.
- Showing Belief Elicitation as Jonathan Woon, Daniel Banko, and Valeria Burdea.
- Using the paper-page byline and status line as the copied citation.
- Showing an empty Connected work heading, with “More from {program}” under a curated list.
- Keeping the 404 message that promised a redirect to the home page.
- Keeping the old corpus and working-paper PDF filenames on the local site.
- Leaving Interactives on the public nav before those pages are ready.
- Pinning the Pages deploy to Ruby 3.2.2.
- Omitting OSF from the December footer.
- Stacking the phone homepage doors as one full-width column.
- Letting the phone Research page list both umbrella headings before the four theme cards.
- Keeping publications in the top nav, teaching under ···, or “Group by program” on the Publications page.
- Leaving phone submenus closed until a tap, including the ··· menu.
- Clipping the bill-sponsorship and presidential-primaries figures on the right on phone.
- Changing the desktop layout as part of the mobile fixes.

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
- Crossover Voting draft: `/Users/WOON/Library/CloudStorage/Dropbox/Research/Projects/Crossover Voting/ParkWoon.Crossover.July2026`.
