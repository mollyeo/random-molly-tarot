# Release checklist — v1.0.0 (DRAFT)

Base commit: 304473a83623939aeb24410135608ded90092140

- [x] Audit original HTML and extract deck mappings.
- [x] Implement zero-dependency engine, demo, and automated tests.
- [x] Prepare documentation and MIT license.
- [x] Owner approved the MIT license and planned changes (2026-12-18).
- [x] Owner approved the proposed project improvements.
- [ ] Create a review branch and PR; do not overwrite the main branch directly.
- [ ] Run CI on GitHub; review diff, resolve failures, merge only after approval.
- [ ] Optional: enable GitHub Pages from main / repository root, then smoke-test the live page.
- [ ] Create GitHub release v1.0.0 with CHANGELOG notes after merge. Set date in CHANGELOG first.
- [ ] If publishing to npm later, verify name availability, remove private: true deliberately, validate npm packaging and ownership.

MIT licensing has been approved; the upgraded code is not published until the remote changes are merged. Do not claim users, stars, external contributions, or releases that do not exist. No selection into any external support program is guaranteed.

## Original audit
Only index.html was tracked. It referenced a Windows-local image directory and an external Pinterest background. The 156 entries contained 78 upright plus 78 reversal entries; duplicates were prevented by array position instead of physical card. No card image binaries were included. The old button disappeared after a draw, requiring refresh to draw again; the new demo lets the user redraw. The original 3-card count and both orientations remain available by default.

## Local validation

Node.js 24: 12 automated tests passed, including simulated DOM event wiring. npm pack --dry-run passed; GitHub CI has not run yet. Real browser rendering was not validated because a local browser executable was unavailable. Verify desktop/mobile layout, keyboard navigation, and image fallback visually before release.
