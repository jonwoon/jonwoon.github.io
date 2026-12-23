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
