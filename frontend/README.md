# In Another Life Frontend

This directory now hosts the Vite + React playground used to prototype the 2D overworld.
It focuses on validating movement, collision, and rendering flow before we connect the
UI to backend timeline services.

## Getting started

```bash
cd frontend
pnpm install  # or npm install
pnpm dev      # or npm run dev
```

Then open the printed localhost URL (default `5173`). Use the arrow keys or WASD to
navigate; hold **Shift** to sprint. Approach the center NPC and press **Space**, **Enter**,
or **E** to spawn a randomized persona agent conversation. Press **Esc** to dismiss the
dialogue overlay.

## Asset notes

- **Tileset**: [0x72 GB Jam 4 tileset](https://0x72.itch.io/gbjam4), mirrored on GitHub for
  CDN access. Licensed under CC-BY-4.0.
- **Trainer sprites**: [Steven Curtis trainer idle sheet](https://opengameart.org/content/overworld-pokemon-style-trainer-sprites),
  released under CC0.

These assets are temporary stand-ins to guide level pacing. Replace them with original
art before shipping.

## Next steps

- Swap canvas rendering for an entity/component system that can integrate narrative
  triggers.
- Load map layouts from JSON exported by Tiled to keep designer workflows flexible.
- Synchronize player position with the backend session graph to resume play seamlessly.
