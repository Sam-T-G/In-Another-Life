import GameMap from './components/GameMap';

const App = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>In Another Life · Navigation Prototype</h1>
        <p>
          Use the arrow keys or WASD to explore the overworld. This prototype stitches a
          Pokémon-inspired tileset with placeholder sprites so we can validate collision
          rules and movement pacing before layering narrative systems. Approach the
          stationed NPC to spin up a randomized persona agent and sample their memory
          blocks via a lightweight conversation flow.
        </p>
      </header>
      <main className="app-main">
        <GameMap />
      </main>
      <aside className="app-sidebar">
        <h2>Controls</h2>
        <ul>
          <li>Arrow Keys / WASD — Move</li>
          <li>Shift — Hold to sprint</li>
          <li>Space / Enter / E — Engage with the NPC agent</li>
          <li>Esc — Exit the current conversation</li>
        </ul>
        <p className="credits">
          Tileset: 0x72 GB Jam 4 (CC-BY-4.0). Trainer sprites: Steven Curtis (CC0). Assets
          sourced via GitHub mirrors for rapid prototyping.
        </p>
      </aside>
    </div>
  );
};

export default App;
