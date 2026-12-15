# HORIZONS — Explore beyond what you know.
An interactive space exploration platform: an interactive Solar System hero, Solar System explorer, Cosmic Scale Simulator, distance calculator, live NASA image search, and an astronomy discovery guide.
Built with React + Vite. No API keys or accounts are needed; image search uses NASA's public Image and Video Library.
## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/
## Deploy
Run `npm run build` and upload the `dist/` folder to any static host (Embarko included). No backend required.
## Sources
Planet data and atmospheres: NASA Planetary Fact Sheets. Images: images-api.nasa.gov (NASA). Mission facts: NASA mission pages. Moon counts: NASA and Minor Planet Center announcements (March 2026); they change as new moons are confirmed, so update `EXTRA` in `src/data.js` when needed.
## Notes
Distances are idealised bounds from average orbit sizes, not live positions. The Solar System diagram is illustrative, not to scale.
