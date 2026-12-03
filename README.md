# Wild Realms
*A Card Game of Nature, Myths, and Monsters*

A self-contained, browser-based tactical card game for one player against a local computer opponent or two players sharing a device. No server, API key, or build system is required.

## Run
Open `index.html` in a modern browser, or enable GitHub Pages under Settings → Pages → Deploy from a branch → main → / (root). The expected project URL is https://mattsimoto.github.io/wild-realms-game/ once Pages is enabled.

## Project
- `index.html`: game shell and rules reader
- `style.css`: shared interface and card design tokens
- `cards.js`: 128-card master catalog
- `engine.js`: deterministic rules and computer player
- `art.js`: original vector illustration system, with card-specific overrides
- `app.js`: browser interface
- `STYLE_GUIDE.md`: art direction and faction subthemes
- `RULES.md`: gameplay and keyword reference

This is a playtest edition. Balance and artwork are designed to be iterated. The computer opponent uses local heuristics rather than a remote AI service. Two-player mode is local hot-seat, not network multiplayer.
