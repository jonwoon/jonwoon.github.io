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
