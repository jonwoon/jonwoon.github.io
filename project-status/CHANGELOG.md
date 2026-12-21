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
