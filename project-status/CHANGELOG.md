# Project Status Change Log

## 2026-10-11T12:29:54-04:00 — Start the build record and lock the research submenu open after first hover.

- Previous version: none (initial status)
- Current SHA-256: `8f1536c4fe77299916ee0b092d54dd4242cd3f3f7d6d540565a3f16a8bfdb80f`
- Material changes:
  - Added project-status/STATUS.md and CHANGELOG.md for the local redesign branch.
  - Research submenu starts closed on each page load, opens on first hover or focus, and stays open until the next page.
  - Narrow-screen rail is provisional: the collapsed overlay is acceptable for now and is marked for a later tweak.

## 2026-10-11T12:43:49-04:00 — Research submenu stays open on research pages and starts closed elsewhere.

- Previous version: [2026-10-11T124349-0400-status.md](history/2026-10-11T124349-0400-status.md)
- Previous SHA-256: `8f1536c4fe77299916ee0b092d54dd4242cd3f3f7d6d540565a3f16a8bfdb80f`
- Current SHA-256: `32eeaac73bb49ae9063d79ce9e129db08fd665285395e22a3443a3e7439d9ace`
- Material changes:
  - On /research/ and pages under it, overview and current projects are open when the page loads.
  - Non-research pages still load with the submenu closed; the first hover or focus opens it for that page only.

## 2026-10-11T12:58:14-04:00 — Research overview is built to the locked 35a design.

- Previous version: [2026-10-11T125814-0400-status.md](history/2026-10-11T125814-0400-status.md)
- Previous SHA-256: `32eeaac73bb49ae9063d79ce9e129db08fd665285395e22a3443a3e7439d9ace`
- Current SHA-256: `389e863c46be528a610707b7af02a606f4c5cfcd1da7c5951c17c1b38fe70e9c`
- Material changes:
  - Replaced the old work-in-progress tiles at /research/ with the two-umbrella overview and click-to-open program view.
  - Used homepage top padding on this scrolling page, and kept the diagram within 880px so the stagger holds on a wide screen.
  - Published papers in a program link to /publications/; work in progress links to /research/current/.
  - Next page, when asked, is current projects.

## 2026-10-11T13:17:20-04:00 — Research overview prose is editable in YAML, and published papers come from the bibliography.

- Previous version: [2026-10-11T131720-0400-status.md](history/2026-10-11T131720-0400-status.md)
- Previous SHA-256: `389e863c46be528a610707b7af02a606f4c5cfcd1da7c5951c17c1b38fe70e9c`
- Current SHA-256: `214a5fa4fc85e7eca2d987da9d2ff95e10abccaea72d87e13da08152abaa878e`
- Material changes:
  - Overview wording lives in _data/research.yml, which the page template reads.
  - Each published paper is a bibliography key. Title, journal abbreviation, year, and link are filled from papers.bib on build.
  - Work in progress stays in the YAML until it has a bibliography entry.

## 2026-10-11T14:20:03-04:00 — Overview sidebar uses bibliography short titles; editing instructions added.

- Previous version: [2026-10-11T142003-0400-status.md](history/2026-10-11T142003-0400-status.md)
- Previous SHA-256: `214a5fa4fc85e7eca2d987da9d2ff95e10abccaea72d87e13da08152abaa878e`
- Current SHA-256: `2f3326f0c38756986ba7732d2db5d953dfeae224d656fbf0cae2f76d0b81ab9a`
- Material changes:
  - Published papers in the research overview use shorttitle from papers.bib. Publications and the CV keep using title.
  - Added project-status/EDITING.md with the steps for changing overview prose, paper lists, short titles, and work in progress.

## 2026-10-11T15:24:54-04:00 — Current projects page built to the locked design.

- Previous version: [2026-10-11T152454-0400-status.md](history/2026-10-11T152454-0400-status.md)
- Previous SHA-256: `2f3326f0c38756986ba7732d2db5d953dfeae224d656fbf0cae2f76d0b81ab9a`
- Current SHA-256: `863100ee17b1e4b4f63c51bea303b292ab0681046f8e46cb90d3dfeab2db5bfd`
- Material changes:
  - Current projects is a local page driven by _data/current.yml, with two feature stories and the full in-progress list.
  - Voting as Fighting and Path-Independent Justice remain private in the atlas, and two projects still have no summary. Those block publishing.
  - Next designed pages, when asked, are publications and writing.

## 2026-10-11T16:27:57-04:00 — Publications page built to the locked design.

- Previous version: [2026-10-11T162757-0400-status.md](history/2026-10-11T162757-0400-status.md)
- Previous SHA-256: `863100ee17b1e4b4f63c51bea303b292ab0681046f8e46cb90d3dfeab2db5bfd`
- Current SHA-256: `caaaad5a2fa1fe8eb48f5007f100da1842c262bff00c60d477abcb08a57167cf`
- Material changes:
  - Publications lists every published article from the bibliography, organized by date, program, topic, or method. Current projects and publications remain uncommitted.

## 2026-10-11T16:38:49-04:00 — Writing page built to the locked design.

- Previous version: [2026-10-11T163849-0400-status.md](history/2026-10-11T163849-0400-status.md)
- Previous SHA-256: `caaaad5a2fa1fe8eb48f5007f100da1842c262bff00c60d477abcb08a57167cf`
- Current SHA-256: `2b0e40e4357808382487cd5e603f0cd367213fc41f7c7910d4de9a8314242921`
- Material changes:
  - Writing is The Reflective Wren: four latest essays from the Substack feed, and the Leadership, Bird by Bird flipbook. Current projects, publications, and writing remain uncommitted.

## 2026-12-20T08:31:24-05:00 — Replace the October redesign briefing with the December local preview.

- Previous version: [2026-12-20T083124-0500-status.md](history/2026-12-20T083124-0500-status.md)
- Previous SHA-256: `2b0e40e4357808382487cd5e603f0cd367213fc41f7c7910d4de9a8314242921`
- Current SHA-256: `008c81eb6cc251879d86eb1c7e4cc53c5bf3fc9aaa33c6e42cbdf764bb13f03b`
- Material changes:
  - December design is now the local site on branch december; October records remain the content source.
  - Home, bio, research, publications, work in progress, writing, program, and paper pages are in the local preview.
  - Remaining owner work includes fitted door images, portrait choice, copy edits, and placeholder teaching and leadership pages.

## 2026-12-20T08:55:29-05:00 — Record the committed December rebuild and the larger type trial.

- Previous version: [2026-12-20T085529-0500-status.md](history/2026-12-20T085529-0500-status.md)
- Previous SHA-256: `008c81eb6cc251879d86eb1c7e4cc53c5bf3fc9aaa33c6e42cbdf764bb13f03b`
- Current SHA-256: `1a2e9e0bd18ebca23133c6797ce92ce13d6d7935d53cf59aff37d2c205c22a9a`
- Material changes:
  - December rebuild is committed on december as 63a7a24; type-size changes are still uncommitted.
  - Type sizes are larger than the December spec, including the nav, after Jonathan found the local type too small.
  - Layout width stays 1120px; the Claude artboard is no longer treated as the browser size.

## 2026-12-20T09:41:18-05:00 — Record that the larger type scale is accepted and name the next work.

- Previous version: [2026-12-20T094118-0500-status.md](history/2026-12-20T094118-0500-status.md)
- Previous SHA-256: `1a2e9e0bd18ebca23133c6797ce92ce13d6d7935d53cf59aff37d2c205c22a9a`
- Current SHA-256: `99dc94fccc5c53d94ef39edd4788deb1ab0db1c0ccb14e9ab83b92f9d2ed24d4`
- Material changes:
  - Jonathan accepted the larger type scale.
  - Next work is page-by-page layout adjustments and a local editor for text and paper inventory.

## 2026-12-20T09:45:37-05:00 — Commit the accepted type scale and add a local editor for site text and paper inventory.

- Previous version: [2026-12-20T094537-0500-status.md](history/2026-12-20T094537-0500-status.md)
- Previous SHA-256: `99dc94fccc5c53d94ef39edd4788deb1ab0db1c0ccb14e9ab83b92f9d2ed24d4`
- Current SHA-256: `70fc6773bd204be3beebbc5441a9901b1182bbd388b12e6eec6453863c0005b0`
- Material changes:
  - Committed the accepted larger type scale as 4a55181.
  - Built a local-only editor at http://127.0.0.1:4001 that inventories papers and writes existing source files.
  - Left the editor uncommitted. Layout adjustments still wait for Jonathan's page list.

## 2026-12-20T13:29:55-05:00 — Keep editor saves from rewriting whole YAML files, and record each save with a changelog and diff.

- Previous version: [2026-12-20T132955-0500-status.md](history/2026-12-20T132955-0500-status.md)
- Previous SHA-256: `70fc6773bd204be3beebbc5441a9901b1182bbd388b12e6eec6453863c0005b0`
- Current SHA-256: `45ce969ddc9651b254612ccf9f3e9bcf4649dfc50a99ff164ea6092936679f59`
- Material changes:
  - Editor saves now change the edited fields and leave the rest of each source file as it is.
  - Each save is recorded in the History tab with field changes and a file diff, and Undo last save restores the previous files.

## 2026-12-20T16:20:58-05:00 — Add Markdown export and import so all site copy can be edited in one file.

- Previous version: [2026-12-20T162058-0500-status.md](history/2026-12-20T162058-0500-status.md)
- Previous SHA-256: `45ce969ddc9651b254612ccf9f3e9bcf4649dfc50a99ff164ea6092936679f59`
- Current SHA-256: `34c3482e067c504b0a9c02ec1081f96fae77e82dfc08bede5ce7e20748a930c8`
- Material changes:
  - The editor can export all page, program, and paper copy to woon-site-copy.md and import that file back.
  - Inventory now collapses the paper list when a paper is open, and program essays can add or remove paragraphs.

## 2026-12-20T16:42:10-05:00 — Apply the first page tweaks and leave vertical alignment and CV opening as open decisions.

- Previous version: [2026-12-20T164210-0500-status.md](history/2026-12-20T164210-0500-status.md)
- Previous SHA-256: `34c3482e067c504b0a9c02ec1081f96fae77e82dfc08bede5ce7e20748a930c8`
- Current SHA-256: `893428d86734cf6cdb2b0cbfb7c52a8017e8760fe0efd487a625f968044a0747`
- Material changes:
  - Nav order is now bio, research, publications, writing, ellipsis, cv, and an empty ellipsis menu is omitted.
  - Publications controls have more space, and group-by-program keeps two cards per row on desktop, including a filtered program view.
  - Short-page vertical alignment and CV frame versus new tab remain open.

## 2026-12-20T21:39:56-05:00 — Apply 1:2 short-page alignment and open the CV in a new tab.

- Previous version: [2026-12-20T213956-0500-status.md](history/2026-12-20T213956-0500-status.md)
- Previous SHA-256: `893428d86734cf6cdb2b0cbfb7c52a8017e8760fe0efd487a625f968044a0747`
- Current SHA-256: `00d4e6d43a990d4188e69f96c4d206e2a9bbe4e21a3f8bd7787d6a6483aa3263`
- Material changes:
  - Short pages now split leftover vertical space 1 part above the content and 2 parts below; long pages keep the usual top padding.
  - The CV nav link opens the October 2026 PDF in a new tab.

## 2026-12-21T14:10:36-05:00 — Replace the program paragraph editor with one essay box and a cited-paper picker.

- Previous version: [2026-12-21T141036-0500-status.md](history/2026-12-21T141036-0500-status.md)
- Previous SHA-256: `00d4e6d43a990d4188e69f96c4d206e2a9bbe4e21a3f8bd7787d6a6483aa3263`
- Current SHA-256: `9fc542ec27dfd6344768f96aa62965f20cac1e507fdd2e704a47fb4019e0edaa`
- Material changes:
  - Program essays in the local editor are now one text box with blank-line paragraphs and {text}[3] citation markup, followed by a picker for the matching papers.
  - Page tweaks for publications spacing, nav order, 1:2 short-page alignment, and new-tab CV are committed as 82ca431.
  - The local editor remains uncommitted.

## 2026-12-21T14:32:41-05:00 — Record that the local editor is committed on december.

- Previous version: [2026-12-21T143241-0500-status.md](history/2026-12-21T143241-0500-status.md)
- Previous SHA-256: `9fc542ec27dfd6344768f96aa62965f20cac1e507fdd2e704a47fb4019e0edaa`
- Current SHA-256: `c86652ceca2bba8bd803d79f6423176c5d6b6f7d6a35a141332c30a713359441`
- Material changes:
  - The local editor, Jekyll tools exclude, and editor history ignore are committed as 8b0c755.
  - The editor remains local only and is still excluded from the public site.

## 2026-12-21T21:29:22-05:00 — Apply the December 21 copy handoff and native paper figures on the local preview.

- Previous version: [2026-12-21T212922-0500-status.md](history/2026-12-21T212922-0500-status.md)
- Previous SHA-256: `c86652ceca2bba8bd803d79f6423176c5d6b6f7d6a35a141332c30a713359441`
- Current SHA-256: `09fcb6a7290ec2117342311ef1afdb13f1f2c31749164346f3ed3d5332052800`
- Material changes:
  - Home, bio, research, publications, work in progress, writing, teaching, and the four program pages now use the December 21 handoff copy.
  - Five exemplar papers now have plain-language sections and native HTML/SVG figures; Awareness and Fairness is unchanged.
  - The flipbook QR domain https://wrenandreflection.com redirects to the live /wren-and-reflection/ page.
  - The copy and figure update remains uncommitted on december.

## 2026-12-21T21:56:24-05:00 — Show program takes and confirm three publication program assignments.

- Previous version: [2026-12-21T215624-0500-status.md](history/2026-12-21T215624-0500-status.md)
- Previous SHA-256: `09fcb6a7290ec2117342311ef1afdb13f1f2c31749164346f3ed3d5332052800`
- Current SHA-256: `debfd142fe81630eee5d5c2be29ab1a62711ea2765c078761d881907acc90f8f`
- Material changes:
  - Woon:2007 is now Democracy's Rules; MinozziWoon:2013 is Truth, Mediated; MinozziWoon:2016 is Truth, Mediated with Democracy's Rules secondary.
  - Program pages now show the organizing question across the full width, then the take, then a rule, then the essay and papers.
  - The copy, figure, assignment, and take updates remain uncommitted on december.

## 2026-12-21T22:33:06-05:00 — Record curly punctuation, the abstract-repeat fix, and the 29 published PDFs on the local site.

- Previous version: [2026-12-21T223306-0500-status.md](history/2026-12-21T223306-0500-status.md)
- Previous SHA-256: `debfd142fe81630eee5d5c2be29ab1a62711ea2765c078761d881907acc90f8f`
- Current SHA-256: `9122083f3bd4158145a93d218946cd51b3bd20a086d380ebd6030f27a1893f25`
- Material changes:
  - User-facing apostrophes and quotation marks are curly. Democracy’s Rules now uses a curly apostrophe.
  - Published papers without plain language no longer repeat the first sentence of the abstract in italics.
  - All 29 published papers now have local PDFs copied from the Writing Corpus Papers folder.

## 2026-12-22T08:02:09-05:00 — Record the new homepage door images and the recropped portrait.

- Previous version: [2026-12-22T080209-0500-status.md](history/2026-12-22T080209-0500-status.md)
- Previous SHA-256: `9122083f3bd4158145a93d218946cd51b3bd20a086d380ebd6030f27a1893f25`
- Current SHA-256: `a8150e9a18ffd688f335ba8ff3f92a25392e933be2740b20a1e002994755a471`
- Material changes:
  - Homepage research and writing doors now use the tall images from website/materials, including the updated wren.
  - The portrait illustration is recropped for the homepage door and the bio page.

## 2026-12-22T21:55:23-05:00 — Replace the homepage research door with the watercolor mosaic-path image.

- Previous version: [2026-12-22T215523-0500-status.md](history/2026-12-22T215523-0500-status.md)
- Previous SHA-256: `a8150e9a18ffd688f335ba8ff3f92a25392e933be2740b20a1e002994755a471`
- Current SHA-256: `7e63aa4ba8988cdd790efc9b1e99068de7a600444724b34052bd004288fdab1a`
- Material changes:
  - The homepage research door now uses Mosaic-topped research path in watercolor.png.

## 2026-12-22T22:13:15-05:00 — Replace publications and work-in-progress cards with short list rows.

- Previous version: [2026-12-22T221315-0500-status.md](history/2026-12-22T221315-0500-status.md)
- Previous SHA-256: `7e63aa4ba8988cdd790efc9b1e99068de7a600444724b34052bd004288fdab1a`
- Current SHA-256: `3bbf5363e0c2f319ea4c1eae44b2695717312db379406a6ecbef57032f2ca7f1`
- Material changes:
  - Publications and work in progress now use list rows with year or status, journal or program, title, and authors or summary.
  - Abstract, Publisher, PDF, and More sit on the author or summary line so rows stay short. Link placement is still provisional.
  - The list layout is visible in the local preview and remains uncommitted.

## 2026-12-22T22:25:05-05:00 — Simplify the work-in-progress rows and drop alternating list bands.

- Previous version: [2026-12-22T222505-0500-status.md](history/2026-12-22T222505-0500-status.md)
- Previous SHA-256: `3bbf5363e0c2f319ea4c1eae44b2695717312db379406a6ecbef57032f2ca7f1`
- Current SHA-256: `2bfac3ae17b8d99d97f278b2b15b4a28563601b179ccf5e2d916f30c90e400df`
- Material changes:
  - Work-in-progress rows now show only the latest draft month and year, with more room for the title and description.
  - Abstract replaces the work-in-progress description, and More sits to the right of PDF.
  - Publications and work-in-progress rows use the page background, with rules between rows and a highlight only on hover or focus.
  - Eight working papers still have no manuscript date, so those list rows leave the date blank.

## 2026-12-22T22:32:33-05:00 — Tighten the work-in-progress list rules, paragraph spacing, and coauthor placement.

- Previous version: [2026-12-22T223233-0500-status.md](history/2026-12-22T223233-0500-status.md)
- Previous SHA-256: `2bfac3ae17b8d99d97f278b2b15b4a28563601b179ccf5e2d916f30c90e400df`
- Current SHA-256: `5b7c15cf187a66905a4b5d66a8319e7ed7d3b41fb30867aa912a7509c13c22f1`
- Material changes:
  - The work-in-progress list now starts with a rule on the first row, and Why this direction no longer has its own rule above it.
  - Why this direction and Where it’s going have extra space between paragraphs.
  - Coauthor names now come first in each work-in-progress description so they stay visible.

## 2026-12-22T22:37:50-05:00 — Show every publication year and keep the journal column to the journal only.

- Previous version: [2026-12-22T223750-0500-status.md](history/2026-12-22T223750-0500-status.md)
- Previous SHA-256: `5b7c15cf187a66905a4b5d66a8319e7ed7d3b41fb30867aa912a7509c13c22f1`
- Current SHA-256: `7afc3e5124c93dc6566d89ea93e148d2b360a5962508c92a2dba7255a4c0697d`
- Material changes:
  - Every publications row now shows its year, including papers that share a year with the row above.
  - The publications journal column no longer shows a secondary program.

## 2026-12-22T22:45:28-05:00 — Put program-page venues on their own line, year first, and tighten citation superscripts.

- Previous version: [2026-12-22T224528-0500-status.md](history/2026-12-22T224528-0500-status.md)
- Previous SHA-256: `7afc3e5124c93dc6566d89ea93e148d2b360a5962508c92a2dba7255a4c0697d`
- Current SHA-256: `747d88668cf83a6bb0fefb7383c0492ee17057d6af4e01afaec70d9e47491eb2`
- Material changes:
  - Program sidebar venues now start on a new line under the title.
  - Program lists show year first, then journal, and working papers show working paper with the year when known.
  - Multi-number citation superscripts no longer have extra space between numbers.

## 2026-12-22T22:50:57-05:00 — Move working-paper questions to the top of paper pages, relabel connected work, and switch the abstract heading when open.

- Previous version: [2026-12-22T225057-0500-status.md](history/2026-12-22T225057-0500-status.md)
- Previous SHA-256: `747d88668cf83a6bb0fefb7383c0492ee17057d6af4e01afaec70d9e47491eb2`
- Current SHA-256: `e97dd8b11c16cc1ec5ecd505e9da85e8a246700b6a0d241f73b6cd231671a816`
- Material changes:
  - Working-paper pages now show the research question at the top of the content, under the title.
  - Connected work lists working papers by short title and working paper.
  - The abstract heading reads Abstract while open and Read the abstract while closed.

## 2026-12-22T22:54:43-05:00 — Remove the extra teaching-page rule and tighten the space above the course lists.

- Previous version: [2026-12-22T225443-0500-status.md](history/2026-12-22T225443-0500-status.md)
- Previous SHA-256: `e97dd8b11c16cc1ec5ecd505e9da85e8a246700b6a0d241f73b6cd231671a816`
- Current SHA-256: `4517c2af295b239816ba1fbb3a7cf82dfb9da9aaf91223d5f6752e516f23189c`
- Material changes:
  - The teaching page now has one rule above the course lists.
  - The course lists sit closer to that remaining rule.

## 2026-12-23T22:19:51-05:00 — Record the review refinements, Leadership reader, Interactives pages, and Jonathan’s two rejected suggestions.

- Previous version: [2026-12-23T221951-0500-status.md](history/2026-12-23T221951-0500-status.md)
- Previous SHA-256: `4517c2af295b239816ba1fbb3a7cf82dfb9da9aaf91223d5f6752e516f23189c`
- Current SHA-256: `23fb6446f2f22fe47785d5fd1d441268edbc1e35c98b2337672e6edcfc7825bf`
- Material changes:
  - Work-in-progress rows now show full descriptions, program citations link to papers, and program pages include program navigation.
  - Leadership is a Bird by Bird reader, and Interactives now offers the 1D and 2D spatial models.
  - Desktop homepage doors stay without persistent captions, and How was the study conducted stays closed by default.
  - The filled December site is committed as 0a4e672; the later review work remains uncommitted.

## 2026-12-24T10:54:32-05:00 — Remove work-in-progress dates and open the list spacing.

- Previous version: [2026-12-24T105432-0500-status.md](history/2026-12-24T105432-0500-status.md)
- Previous SHA-256: `23fb6446f2f22fe47785d5fd1d441268edbc1e35c98b2337672e6edcfc7825bf`
- Current SHA-256: `809c5cf8797df59797901f42600d52914c3633221bfbaaac76f91373666a0d23`
- Material changes:
  - Work-in-progress rows no longer show draft dates.
  - Each work-in-progress row keeps more space between the description and the Abstract or PDF links.
  - Why this direction now starts farther below the work-in-progress list.

## 2026-12-27T20:50:31-05:00 — Refine the Leadership reader and leave the introduction as a placeholder.

- Previous version: [2026-12-27T205031-0500-status.md](history/2026-12-27T205031-0500-status.md)
- Previous SHA-256: `809c5cf8797df59797901f42600d52914c3633221bfbaaac76f91373666a0d23`
- Current SHA-256: `47def82391b29e31c19d32c89264822845cc1562ae16e588ac5f4c225cee9a6f`
- Material changes:
  - Leadership bird facts now use the scientific name in italics, and the illustration panel shows only the common name.
  - Leadership illustration and text panels keep a fixed height, and previous/next are text controls.
  - The Leadership introduction is a placeholder until Jonathan rewrites it.

## 2026-12-27T21:15:20-05:00 — Put Jonathan’s Leadership introduction on the page and restyle the cards from the Mixam print edition.

- Previous version: [2026-12-27T211520-0500-status.md](history/2026-12-27T211520-0500-status.md)
- Previous SHA-256: `47def82391b29e31c19d32c89264822845cc1562ae16e588ac5f4c225cee9a6f`
- Current SHA-256: `b330026377991fb1dce25a7bb12c09cece941f48f85c6593249367f88b4b5e36`
- Material changes:
  - Leadership now uses Jonathan’s introduction, with no name and no original flipbook link on that page.
  - Leadership cards follow the Mixam pocket satin print design, notes are 80% of the previous size, the card select is rounded, and the page title is italic.
  - The original flipbook remains at /wren-and-reflection/.

## 2026-12-27T21:37:50-05:00 — Tighten the Leadership title block and match Mixam kickers, illustration sizes, and off-white cards.

- Previous version: [2026-12-27T213750-0500-status.md](history/2026-12-27T213750-0500-status.md)
- Previous SHA-256: `b330026377991fb1dce25a7bb12c09cece941f48f85c6593249367f88b4b5e36`
- Current SHA-256: `616d84dc1d62966b669abce2d42c9b192cbffe3c8ab3e6acac8d0a08e9ab5497`
- Material changes:
  - The first Leadership introduction paragraph sits under the title, and the last two sit under the reader.
  - Card kickers use the Mixam number-and-bird form, illustrations use Mixam sizes, and cards return to the site off-white background.
  - Leadership note size and line spacing stay as they are.

## 2026-12-27T22:03:52-05:00 — Link the December 2026 Path-Independent Justice and Beyond Equilibrium drafts.

- Previous version: [2026-12-27T220352-0500-status.md](history/2026-12-27T220352-0500-status.md)
- Previous SHA-256: `616d84dc1d62966b669abce2d42c9b192cbffe3c8ab3e6acac8d0a08e9ab5497`
- Current SHA-256: `7c8bc690e00b94a809a206fc6102fc4a252b8ec6606b1496442d64677e73c9fd`
- Material changes:
  - Path-Independent Justice now links the December 2026 PDF.
  - Beyond Equilibrium now has a public December 2026 draft PDF.

## 2026-12-27T22:14:03-05:00 — Shorten the Bio lede to the first sentence.

- Previous version: [2026-12-27T221403-0500-status.md](history/2026-12-27T221403-0500-status.md)
- Previous SHA-256: `7c8bc690e00b94a809a206fc6102fc4a252b8ec6606b1496442d64677e73c9fd`
- Current SHA-256: `d7b08b51a1d3e5a440d7451ec7f7de1253871e4acc823e988cc8736dff7e898f`
- Material changes:
  - The Bio page lede is now only I’m a professor of political science at the University of Pittsburgh.
  - The homepage lede still uses the full December 21 paragraph.

## 2026-12-27T22:40:48-05:00 — Restyle Leadership as a warmer illustrated-book spread.

- Previous version: [2026-12-27T224048-0500-status.md](history/2026-12-27T224048-0500-status.md)
- Previous SHA-256: `d7b08b51a1d3e5a440d7451ec7f7de1253871e4acc823e988cc8736dff7e898f`
- Current SHA-256: `22330bc23c2172c1d37de066289936eb7b08bd67398df89e524877246adb50bc`
- Material changes:
  - Leadership now uses a shorter, borderless spread with observation on the left and the reflection on the right.
  - Navigation adds prominent arrows, a 1 / 52 counter, and a random reflection control.
  - Imported dropdown titles restore missing spaces, and the closing Reflective Wren and correspondence lines are links.

## 2026-12-27T22:51:33-05:00 — Add the requested Bio page links.

- Previous version: [2026-12-27T225133-0500-status.md](history/2026-12-27T225133-0500-status.md)
- Previous SHA-256: `22330bc23c2172c1d37de066289936eb7b08bd67398df89e524877246adb50bc`
- Current SHA-256: `764b075ef956eec35a98edfed747c39538a2b694c2c1407f8dbf302be8f92aa1`
- Material changes:
  - The Bio lede links University of Pittsburgh to the Pitt home page.
  - Bio paragraphs now link my recent work, Department of Political Science, the nature of leadership, and essays for a wider audience.

## 2026-12-27T22:52:24-05:00 — Move Bio appointments, education, and editorial under the portrait.

- Previous version: [2026-12-27T225224-0500-status.md](history/2026-12-27T225224-0500-status.md)
- Previous SHA-256: `764b075ef956eec35a98edfed747c39538a2b694c2c1407f8dbf302be8f92aa1`
- Current SHA-256: `01193be3266da3b038d969b30d1164c0f85160709980b61055e38a2220d1efa1`
- Material changes:
  - Appointments, Education, and Editorial now sit under the Bio portrait.
  - Each facts label sits above its text so the narrower left column stays readable.

## 2026-12-27T23:00:03-05:00 — House the Leadership book on the standard site background and split its navigation.

- Previous version: [2026-12-27T230003-0500-status.md](history/2026-12-27T230003-0500-status.md)
- Previous SHA-256: `01193be3266da3b038d969b30d1164c0f85160709980b61055e38a2220d1efa1`
- Current SHA-256: `f56b434b2f68a93adeceb919be3adb899336f25d153d8247d2a9b4877e07e1c8`
- Material changes:
  - The Leadership page uses the standard site background, and the warmer colors stay on the book spread.
  - The card number and bird name sit at the upper right, and the natural-history note stays under the illustration.
  - Navigation now separates sequential Previous and Next from the jump and Random controls.

## 2026-12-28T06:53:10-05:00 — Restyle Leadership navigation and invitation box, and record the committed december work.

- Previous version: [2026-12-28T065310-0500-status.md](history/2026-12-28T065310-0500-status.md)
- Previous SHA-256: `f56b434b2f68a93adeceb919be3adb899336f25d153d8247d2a9b4877e07e1c8`
- Current SHA-256: `3eb2d6a57f9286775c59bb7d1fe54e3478387a423eba1eda512a8efbf0ad6014`
- Material changes:
  - Leadership sequential controls are unboxed chevrons around the counter, and browsing uses an understated Browse reflections control with shuffle Random.
  - The Leadership invitation box is pale sage, 80% of the content width, with slightly smaller serif text.
  - Browse dropdown titles include the bird common name, and the closed label stays Browse reflections.
  - STATUS now records commit 837524c as the last committed december work, with the navigation restyle still uncommitted and unpushed.

## 2026-12-28T07:03:45-05:00 — Shorten the Leadership introduction, center the invitation, and fix the card titles and Browse control.

- Previous version: [2026-12-28T070345-0500-status.md](history/2026-12-28T070345-0500-status.md)
- Previous SHA-256: `3eb2d6a57f9286775c59bb7d1fe54e3478387a423eba1eda512a8efbf0ad6014`
- Current SHA-256: `26b1d2e05c53dc9b371f42002c684804c1cf2daa8f848b82737e344c09f12b34`
- Material changes:
  - The Leadership introduction now uses Jonathan’s shorter copy.
  - The sage invitation text is centered.
  - The browse control reads Browse, with the caret on the left.
  - Each Leadership card title now sits in the same place.

## 2026-12-28T07:06:59-05:00 — Make the Research theme cards the primary path, with list links below the grid.

- Previous version: [2026-12-28T070659-0500-status.md](history/2026-12-28T070659-0500-status.md)
- Previous SHA-256: `26b1d2e05c53dc9b371f42002c684804c1cf2daa8f848b82737e344c09f12b34`
- Current SHA-256: `e3a2763c7b990b39f999810a27da4b9ed2f5a26e4632e6ac80ca3caf2914007c`
- Material changes:
  - Research card titles now include a subtle right-facing arrow.
  - See what I’m working on now and See all publications moved below the four cards into a centered row.

## 2026-12-28T07:14:09-05:00 — Tighten Leadership card and navigation spacing, and shorten the Reflective Wren invitation.

- Previous version: [2026-12-28T071409-0500-status.md](history/2026-12-28T071409-0500-status.md)
- Previous SHA-256: `e3a2763c7b990b39f999810a27da4b9ed2f5a26e4632e6ac80ca3caf2914007c`
- Current SHA-256: `48cd8b98627443fe59ba34ce484fbb2d4c71a5a0fde58ee298164f6ef80314f6`
- Material changes:
  - Leadership notes now sit directly under the card titles, without a reserved blank line.
  - The two Leadership navigation rows sit closer together.
  - The first invitation line is now “I sometimes expand on these ideas at The Reflective Wren,” with the publication name italicized.

## 2026-12-28T07:18:35-05:00 — Update the Leadership card when the URL fragment changes.

- Previous version: [2026-12-28T071835-0500-status.md](history/2026-12-28T071835-0500-status.md)
- Previous SHA-256: `48cd8b98627443fe59ba34ce484fbb2d4c71a5a0fde58ee298164f6ef80314f6`
- Current SHA-256: `c050fd17127b0de87ed1be3f007948bcfebc3e9044dc5b14bd8f1eba08dfafb6`
- Material changes:
  - Leadership now listens for hash changes, so moving from #1 to #51 updates the reflection without a reload.

## 2026-12-28T07:35:08-05:00 — Regrouped Work in progress and updated its page navigation.

- Previous version: [2026-12-28T073508-0500-status.md](history/2026-12-28T073508-0500-status.md)
- Previous SHA-256: `c050fd17127b0de87ed1be3f007948bcfebc3e9044dc5b14bd8f1eba08dfafb6`
- Current SHA-256: `a0ce70510e95e0940a7d81713a7ff333c0e9e60269e9d3e6eb50d99e02d46dc8`
- Material changes:
  - Work in progress now places Back to research and All publications under the title, and Current projects and Research directions under the lede.
  - The 13 current projects are grouped into three expandable sections: History, inequality, and justice; Beliefs and behavior; and Modeling politics.
  - The paper-by-paper assignment of those sections remains provisional until Jonathan confirms it.

## 2026-12-28T07:45:57-05:00 — Updated Work in progress labels and removed list descriptions.

- Previous version: [2026-12-28T074557-0500-status.md](history/2026-12-28T074557-0500-status.md)
- Previous SHA-256: `a0ce70510e95e0940a7d81713a7ff333c0e9e60269e9d3e6eb50d99e02d46dc8`
- Current SHA-256: `46f49b31c4d0aef0d0d01ab5b402714fe58d41e6f7467e35ab7cc477482a7008`
- Material changes:
  - Work in progress now uses Explore my research themes, See all publications, and Read about my current research directions, and no longer has a Current projects link.
  - Work-in-progress list rows now show the title and coauthors, with no project description.
  - The two Research list links no longer have a middle dot and sit 22px apart.

## 2026-12-28T07:50:04-05:00 — Restored one-line Work in progress descriptions and collapsed two sections by default.

- Previous version: [2026-12-28T075004-0500-status.md](history/2026-12-28T075004-0500-status.md)
- Previous SHA-256: `46f49b31c4d0aef0d0d01ab5b402714fe58d41e6f7467e35ab7cc477482a7008`
- Current SHA-256: `eec246c5bfe0ec8fabeb072ddec62642f6685060b09171a79adbad08585f657a`
- Material changes:
  - Work-in-progress paper titles are now semi-bold.
  - Work-in-progress list rows again show a one-line description, with coauthors first when there are any.
  - Beliefs and behavior and Modeling politics now start closed. History, inequality, and justice still starts open.

## 2026-12-28T07:55:05-05:00 — Widened the Teaching undergraduate column and removed one course.

- Previous version: [2026-12-28T075505-0500-status.md](history/2026-12-28T075505-0500-status.md)
- Previous SHA-256: `eec246c5bfe0ec8fabeb072ddec62642f6685060b09171a79adbad08585f657a`
- Current SHA-256: `c938ee3561f05d48c4482977c126de586147384a5785210de4548224d9d65437`
- Material changes:
  - On desktop, the Teaching undergraduate column is wider so the capstone titles fit on one line.
  - Business, Politics, and Public Policy is no longer listed on the Teaching page.

## 2026-12-28T08:13:40-05:00 — Add the Crossover Voting draft and align public working-paper records with the drafts on the site.

- Previous version: [2026-12-28T081340-0500-status.md](history/2026-12-28T081340-0500-status.md)
- Previous SHA-256: `c938ee3561f05d48c4482977c126de586147384a5785210de4548224d9d65437`
- Current SHA-256: `cb797b575de881bdf334ea83adbbffc1771db04a30e8c51568942e1826114205`
- Material changes:
  - Party Norms Prevail now has the July 17, 2026 public draft, the draft title, and the draft abstract.
  - The former Beyond Equilibrium paper now uses the draft title Computation and the Dynamics of Political Systems and the draft abstract.
  - Path-Independent Justice now uses the December 21, 2026 draft abstract and date.
  - Awareness and Fairness, Who Sees Racism, Veracity Judgments, and the 29 published PDFs already matched the recorded titles and abstracts.

## 2026-12-28T09:19:39-05:00 — Replace Work in progress summaries with short topic descriptions and update the paper-page questions.

- Previous version: [2026-12-28T091939-0500-status.md](history/2026-12-28T091939-0500-status.md)
- Previous SHA-256: `cb797b575de881bdf334ea83adbbffc1771db04a30e8c51568942e1826114205`
- Current SHA-256: `793dbc69e41f1906898fbe8de5a38fd29b00c90a1bf40861a4fdfc478d8b0154`
- Material changes:
  - Work in progress list rows now use the short topic descriptions, keep those descriptions visible when Abstract opens, and place the full abstract below the row.
  - Paper-page questions now follow the 2026-12-28 table, except the two questions marked keep.
  - Voting as Fighting shows its question and short description, with no empty Abstract control or section.
  - The six public drafts remain linked pending Jonathan’s confirmation that they are still appropriate.

## 2026-12-28T10:37:26-05:00 — Record the confirmed public drafts and the shared paper-page layout.

- Previous version: [2026-12-28T103726-0500-status.md](history/2026-12-28T103726-0500-status.md)
- Previous SHA-256: `793dbc69e41f1906898fbe8de5a38fd29b00c90a1bf40861a4fdfc478d8b0154`
- Current SHA-256: `0b909f30da15b9bc8b96f92e9d674e6f235b2b2ff2df531318489929a1352854`
- Material changes:
  - Jonathan confirmed that all six public working-paper drafts stay public.
  - Paper pages now use one reading column, a visible author byline, a subdued program breadcrumb, and curated connected work.
  - Reader questions are live on the six plain-language pages. The other published questions remain proposals.
  - BurdeaWoon:2025 and MinozziWoon:2025 use their PDF abstracts, and Woon:2007 now says conflict.
  - The local editor can edit paper questions, plain-language sections, figure references, and related papers.

## 2026-12-28T10:52:00-05:00 — Show the suggested reader question on every published paper, at the section-heading size.

- Previous version: [2026-12-28T105200-0500-status.md](history/2026-12-28T105200-0500-status.md)
- Previous SHA-256: `0b909f30da15b9bc8b96f92e9d674e6f235b2b2ff2df531318489929a1352854`
- Current SHA-256: `57f747a730f2e0529959406bdca5d58fa29b41c605a3ac045532bc6f26b008a7`
- Material changes:
  - All 29 published papers now display the 2026-12-28 reader questions.
  - Paper questions are italic, 26px, and the same weight as the plain-language section headings.

## 2026-12-28T10:59:29-05:00 — Lighten the paper question and separate the paper-page actions.

- Previous version: [2026-12-28T105929-0500-status.md](history/2026-12-28T105929-0500-status.md)
- Previous SHA-256: `57f747a730f2e0529959406bdca5d58fa29b41c605a3ac045532bc6f26b008a7`
- Current SHA-256: `7ce1a78368bf96021e9a0707f034e645f48eeed012537f404472007b79e48f79`
- Material changes:
  - Reader questions stay 26px but return to regular weight and the blue color.
  - PDF, publisher, and Cite sit at the right of the year and journal. Cite expands the citation and a copy icon copies it.
  - More from the program is smaller, muted, and flush right.

## 2026-12-28T11:17:22-05:00 — Widen the paper header and question, and indent quotes and connected work.

- Previous version: [2026-12-28T111722-0500-status.md](history/2026-12-28T111722-0500-status.md)
- Previous SHA-256: `7ce1a78368bf96021e9a0707f034e645f48eeed012537f404472007b79e48f79`
- Current SHA-256: `6de31b7ebb1445ff68a949b224694e13c6d8471bbcf84c2fb8aa96322f235e4e`
- Material changes:
  - Desktop paper headers and questions are 88% of the navigation content width. The reading column stays 820px.
  - Pull quotes and connected work are 80% of the reading column and shifted right. Phone uses the full content width.

## 2026-12-28T11:19:55-05:00 — Widen the paper header and question to the navigation content width.

- Previous version: [2026-12-28T111955-0500-status.md](history/2026-12-28T111955-0500-status.md)
- Previous SHA-256: `6de31b7ebb1445ff68a949b224694e13c6d8471bbcf84c2fb8aa96322f235e4e`
- Current SHA-256: `743a867fd175d5cc62cf1da8b14af11bc8897fecba41e7c9f6973c7dfffaefe8`
- Material changes:
  - Desktop paper headers and questions now match the navigation content width. The reading column stays 820px.

## 2026-12-28T12:22:56-05:00 — Update the homepage headline and add a research submenu.

- Previous version: [2026-12-28T122256-0500-status.md](history/2026-12-28T122256-0500-status.md)
- Previous SHA-256: `743a867fd175d5cc62cf1da8b14af11bc8897fecba41e7c9f6973c7dfffaefe8`
- Current SHA-256: `3513467556efb5e4aee5a3c192973ecfd1648cb1fe37e0d32d06402184e5ed62`
- Material changes:
  - The homepage headline is now People disagree. The politics of navigating differences is what I study.
  - Research opens a submenu with Thematic overview and Work in progress.

## 2026-12-28T12:34:11-05:00 — Revise the Publications header to match Work in progress.

- Previous version: [2026-12-28T123411-0500-status.md](history/2026-12-28T123411-0500-status.md)
- Previous SHA-256: `3513467556efb5e4aee5a3c192973ecfd1648cb1fe37e0d32d06402184e5ed62`
- Current SHA-256: `bc9ae9b5edf30178f9299880f59daaf7a1157ec5e7130815471bf0a40c2f834c`
- Material changes:
  - Publications now has Explore my research themes and See my work in progress under the title.
  - The Publications lede and header Google Scholar link are gone. Scholar remains in the footer.

## 2026-12-28T12:34:17-05:00 — Record that Publications no longer uses the handoff lede.

- Previous version: [2026-12-28T123417-0500-status.md](history/2026-12-28T123417-0500-status.md)
- Previous SHA-256: `bc9ae9b5edf30178f9299880f59daaf7a1157ec5e7130815471bf0a40c2f834c`
- Current SHA-256: `25016d0199aee97d111cc63573707adf4cc60bdc9902910fe7511bec785650ad`
- Material changes:
  - Publications no longer keeps the December 21 lede.

## 2026-12-28T14:14:27-05:00 — Lowercase the research submenu and tighten the Publications controls.

- Previous version: [2026-12-28T141427-0500-status.md](history/2026-12-28T141427-0500-status.md)
- Previous SHA-256: `25016d0199aee97d111cc63573707adf4cc60bdc9902910fe7511bec785650ad`
- Current SHA-256: `49a4c9ef55faaf3356d8995891cffc9e1d210a67059b1fa1fc541d86e1b9c2d1`
- Material changes:
  - The research submenu labels are now thematic overview and work in progress.
  - The Publications sort and group controls sit closer under the title links.

## 2026-12-28T14:17:19-05:00 — Narrow the Leadership invitation box.

- Previous version: [2026-12-28T141719-0500-status.md](history/2026-12-28T141719-0500-status.md)
- Previous SHA-256: `49a4c9ef55faaf3356d8995891cffc9e1d210a67059b1fa1fc541d86e1b9c2d1`
- Current SHA-256: `95c6f93f058d633bacd66f6a471012f38d4220bd718648de811b28f8d1590be6`
- Material changes:
  - The Leadership invitation box is now 64% of the content width on desktop. Phone still uses the full content width.

## 2026-12-28T14:38:04-05:00 — Record Belief Elicitation author order and hide empty connected work.

- Previous version: [2026-12-28T143804-0500-status.md](history/2026-12-28T143804-0500-status.md)
- Previous SHA-256: `95c6f93f058d633bacd66f6a471012f38d4220bd718648de811b28f8d1590be6`
- Current SHA-256: `da284229809a28c3264987c1496c93433bb6c2f85a7ce321f5d0b048ba3fe83f`
- Material changes:
  - Belief Elicitation now lists Daniel Banko, Valeria Burdea, and Jonathan Woon, in last-name order.
  - Paper pages hide Connected work when no papers are listed, and show More from the program only in that case.

## 2026-12-28T15:48:20-05:00 — Remove paper-page short descriptions and keep the reading column width fixed.

- Previous version: [2026-12-28T154820-0500-status.md](history/2026-12-28T154820-0500-status.md)
- Previous SHA-256: `da284229809a28c3264987c1496c93433bb6c2f85a7ce321f5d0b048ba3fe83f`
- Current SHA-256: `d74f92f710657ebb458768de7ca56a17ae68ca4ae07099b47f1816e09c00bc95`
- Material changes:
  - Paper pages no longer show the Work in progress short description.
  - The paper reading column stays 820px wide whether sections are open or closed.
  - Repaired working-paper front matter so recorded abstracts and the Veracity PDF load again.

## 2026-12-28T15:57:50-05:00 — Revise the 404 message so it no longer promises a redirect.

- Previous version: [2026-12-28T155750-0500-status.md](history/2026-12-28T155750-0500-status.md)
- Previous SHA-256: `d74f92f710657ebb458768de7ca56a17ae68ca4ae07099b47f1816e09c00bc95`
- Current SHA-256: `8d99b8acfca38f57a32cd917bb53ed649b036979837fb5d24b38dc6b3718dd32`
- Material changes:
  - The 404 page now says the requested page does not seem to exist, and it stays on that page.
  - Recorded that the December site does not yet embed the live Google Analytics tag.

## 2026-12-28T16:16:13-05:00 — Replace the Work in progress short descriptions.

- Previous version: [2026-12-28T161613-0500-status.md](history/2026-12-28T161613-0500-status.md)
- Previous SHA-256: `8d99b8acfca38f57a32cd917bb53ed649b036979837fb5d24b38dc6b3718dd32`
- Current SHA-256: `e183379abc31c4b197a58b75b1aa278d34fa66480a595e981b75b686f6a168bf`
- Material changes:
  - Updated all 13 working-paper descriptions on the Work in progress list.

## 2026-12-28T16:26:02-05:00 — Enable Google Analytics on the December site.

- Previous version: [2026-12-28T162602-0500-status.md](history/2026-12-28T162602-0500-status.md)
- Previous SHA-256: `e183379abc31c4b197a58b75b1aa278d34fa66480a595e981b75b686f6a168bf`
- Current SHA-256: `c0818ddb55d8c88062373977cd2367cca5650c2061411dfab945e929df95a61a`
- Material changes:
  - The December site now loads Google Analytics G-4VSWFSSTB4.

## 2026-12-28T16:29:22-05:00 — Reorder program-page paper lists.

- Previous version: [2026-12-28T162922-0500-status.md](history/2026-12-28T162922-0500-status.md)
- Previous SHA-256: `c0818ddb55d8c88062373977cd2367cca5650c2061411dfab945e929df95a61a`
- Current SHA-256: `9e7b98ff12559a6e5d7813a3cb37759f3faed7dbb105b8c0e0820f1497637cc2`
- Material changes:
  - All papers in this program now lists undated working papers, then dated working papers, then published papers.

## 2026-12-28T16:41:44-05:00 — Record manuscript dates for all working papers.

- Previous version: [2026-12-28T164144-0500-status.md](history/2026-12-28T164144-0500-status.md)
- Previous SHA-256: `9e7b98ff12559a6e5d7813a3cb37759f3faed7dbb105b8c0e0820f1497637cc2`
- Current SHA-256: `9cbc44d6bd06a8ac15a0476b068b842adf0d814309dcb43350d95cfcc99883c7`
- Material changes:
  - Jonathan supplied dates for Who Sees Racism, Religious Compassion, Belief Elicitation, Second Order Beliefs, Voting as Fighting, and Asymmetric Partisan Perceptions.
  - All 13 working papers now have manuscript dates, and paper pages show the month and year.

## 2026-12-28T16:47:34-05:00 — Put paper-page citations in APSR form.

- Previous version: [2026-12-28T164734-0500-status.md](history/2026-12-28T164734-0500-status.md)
- Previous SHA-256: `9cbc44d6bd06a8ac15a0476b068b842adf0d814309dcb43350d95cfcc99883c7`
- Current SHA-256: `ae2a069d205fd52e84ad4d52326f1d2dcb49570990971d651acd77667595b494`
- Material changes:
  - Cite now uses APSR author-date citations: inverted first author, year, quoted title, and journal or Unpublished manuscript.
  - Working-paper citations use Unpublished manuscript and the manuscript date instead of the review status.

## 2026-12-28T16:55:59-05:00 — Record PDF filename choices without renaming files.

- Previous version: [2026-12-28T165559-0500-status.md](history/2026-12-28T165559-0500-status.md)
- Previous SHA-256: `ae2a069d205fd52e84ad4d52326f1d2dcb49570990971d651acd77667595b494`
- Current SHA-256: `178a38c55f2daed4dbb615504c2f5906663dfd14774afbd0a0ceea851c2be515`
- Material changes:
  - Who Sees Racism and Path-Independent Justice keep their current PDF filenames.
  - Awareness and Fairness is recorded to become Woon.AwarenessFairness.Aug2026.pdf, and published-paper PDF names are under review.

## 2026-12-28T17:00:00-05:00 — Apply the confirmed working-paper and published PDF filenames.

- Previous version: [2026-12-28T170000-0500-status.md](history/2026-12-28T170000-0500-status.md)
- Previous SHA-256: `178a38c55f2daed4dbb615504c2f5906663dfd14774afbd0a0ceea851c2be515`
- Current SHA-256: `fbdb9f41e56a451781115479e9a3f725bf28bcc05ce609fd9c99ff49af5b6ec6`
- Material changes:
  - Working-paper PDFs now use the confirmed names, and Who Sees Racism and Path-Independent Justice keep their previous filenames.
  - All 29 published PDFs now use Author.Keyword.Journal.Year names, and the bibliography and paper pages link those files.
  - Filename confirmation is no longer remaining owner work.

## 2026-12-28T17:13:56-05:00 — Add the confirmed connected-work lists to the working-paper pages.

- Previous version: [2026-12-28T171356-0500-status.md](history/2026-12-28T171356-0500-status.md)
- Previous SHA-256: `fbdb9f41e56a451781115479e9a3f725bf28bcc05ce609fd9c99ff49af5b6ec6`
- Current SHA-256: `3d4de5f9e5a9171ecf30a33bebf849d3f4adb2b510d4f93ecad3090ce1603544`
- Material changes:
  - Eleven working papers that previously showed only a program link now list confirmed connected work.
  - Belief Elicitation lists Online Belief Elicitation, Getting It Right, and Second Order Beliefs.
  - Just a Meme? and Religious Compassion list each other.

## 2026-12-28T17:23:23-05:00 — Add the favicon, LinkedIn footer icons, and drafted page metadata.

- Previous version: [2026-12-28T172323-0500-status.md](history/2026-12-28T172323-0500-status.md)
- Previous SHA-256: `3d4de5f9e5a9171ecf30a33bebf849d3f4adb2b510d4f93ecad3090ce1603544`
- Current SHA-256: `edeaf1ecfa225f881ea97de5075650c82968fa7e893a398720aaaad5b1efa992`
- Material changes:
  - The supplied 48, 150, and 180 pixel favicon files are wired into the December preview.
  - The footer keeps the email address as text and uses the old al-folio icons for Scholar, ORCID, and LinkedIn.
  - Page titles, descriptions, canonical URLs, and Open Graph tags are drafted from existing copy.
  - The committed paper-page dates, citations, renamed PDFs, and connected-work lists are recorded as 3f89b5d.

## 2026-12-28T17:32:27-05:00 — Add OSF, unpublish Interactives, and record the page-metadata check.

- Previous version: [2026-12-28T173227-0500-status.md](history/2026-12-28T173227-0500-status.md)
- Previous SHA-256: `edeaf1ecfa225f881ea97de5075650c82968fa7e893a398720aaaad5b1efa992`
- Current SHA-256: `f36c2d02fd57e3aa23d365e9f38ed0adf37a6e973ada70c55bb0119943e04a8a`
- Material changes:
  - The footer now includes the OSF icon for https://osf.io/hbyxj/.
  - Interactives are off the nav and unpublished until those pages are ready.
  - Page metadata is implemented on the December pages and was checked across the local preview.

## 2026-12-28T18:06:25-05:00 — Confirm the Publications description and bio-portrait preview image.

- Previous version: [2026-12-28T180625-0500-status.md](history/2026-12-28T180625-0500-status.md)
- Previous SHA-256: `f36c2d02fd57e3aa23d365e9f38ed0adf37a6e973ada70c55bb0119943e04a8a`
- Current SHA-256: `727840e84b607b8de7546bba586448410406371aea051e39a436e818433dd155`
- Material changes:
  - Jonathan confirmed the Publications description “Published papers by Jonathan Woon.”
  - Jonathan confirmed the bio portrait as the Open Graph and Twitter preview image.

## 2026-12-28T18:16:20-05:00 — Record the live December site publish and keep december for Interactives testing.

- Previous version: [2026-12-28T181620-0500-status.md](history/2026-12-28T181620-0500-status.md)
- Previous SHA-256: `727840e84b607b8de7546bba586448410406371aea051e39a436e818433dd155`
- Current SHA-256: `3bd6fa505066096335ff5414098e43ad4723530b25bba93a5a7f7f15898cff3b`
- Material changes:
  - The December site is live at https://jonwoon.github.io/ from master 492861b.
  - december remains at f25dd4a for Interactives testing.
  - The Pages deploy now uses Ruby 3.2.11 after the first live deploy failed on Ruby 3.2.2.
  - Interactives stay unpublished, and remaining owner work is otherwise unchanged.

## 2026-12-28T18:51:18-05:00 — Record the local mobile-only layout fixes and keep desktop unchanged.

- Previous version: [2026-12-28T185118-0500-status.md](history/2026-12-28T185118-0500-status.md)
- Previous SHA-256: `3bd6fa505066096335ff5414098e43ad4723530b25bba93a5a7f7f15898cff3b`
- Current SHA-256: `dda9617347adaf0675b8b939e1b4fd40fa8f391abf9f885b7595f15d40aeefab`
- Material changes:
  - Phone homepage keeps three narrow doors side by side, with visible captions and no oversized portrait.
  - Phone Research groups each umbrella heading with its two program cards; desktop keeps the two-column grid.
  - Wide paper figures scroll inside the figure on phone so the right-side results stay reachable.
  - Phone Bio, Leadership, heading gaps, and menu targets were tightened; desktop at 1280px was checked and left as it was.
  - The mobile fixes are local and uncommitted; live remains master 492861b.

## 2026-12-28T19:06:34-05:00 — Record the theme labels, research-submenu publications, teaching in the top nav, and expanded phone submenus.

- Previous version: [2026-12-28T190634-0500-status.md](history/2026-12-28T190634-0500-status.md)
- Previous SHA-256: `dda9617347adaf0675b8b939e1b4fd40fa8f391abf9f885b7595f15d40aeefab`
- Current SHA-256: `1e1700059b58695833427fc23e41457aeb65753712daed7d06201b7fdc47884e`
- Material changes:
  - Publications now says Group by theme, and theme pages say All papers in this theme.
  - Top nav is bio, research, teaching, writing, ..., cv. Publications moved into the research submenu. Leadership remains under the more menu.
  - On phone, opening Menu shows the research submenu and the more submenu already expanded.
  - These changes are local and uncommitted; live remains master 492861b.
