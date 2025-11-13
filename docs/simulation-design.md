# Branching Timeline & Simulation Design

This document expands on the vision by detailing how the "fast-forward" life
simulation operates, which agents participate in each phase, and the supporting
infrastructure that keeps the experience deterministic yet surprising.

## Core experience loop

1. **Explore**: The player moves through a 2D overworld (think classic Pokémon)
   discovering interactable hotspots tagged with themes (career, family, love,
   friends, wellness, finance).
2. **Commit**: Interacting with a hotspot queues an *intent* (e.g., "pursue a new
   role", "plan a family trip"). Intents are batched into a *season* (a few in-game
   months) before the player triggers a fast-forward.
3. **Simulate**: The player or system advances the timeline. Agents stitch intents
   into a narrated montage, simulate stat changes, and produce new branches.
4. **Reflect**: Results unlock narrative nodes, relationship updates, and optional
   side quests. The player decides whether to stay the course, rewind, or pivot to a
   new branch.

The cadence encourages reflective play while allowing quick iteration through life
chapters.

## Branching timeline architecture

### Timeline graph

- **Node (`TimelineNode`)**: Represents the state at the end of a season. Stores
  aggregate stats, inventory, relationships, and unlocked narrative flags.
- **Edge (`TimelineEdge`)**: Captures the transition from one node to another. Each
  edge stores the initiating intents, the generated narrative montage, stat deltas,
  and agent provenance data for auditability.
- **Branch (`TimelineBranch`)**: A path through the graph marked by a guiding theme
  (e.g., "career-first", "family-centric"). Branch metadata powers UI labeling and
  fast navigation.

The backend treats the timeline as an append-only graph with reversible branches.
Players can rewind to any node, spawn a new branch, or merge branches when they
converge on equivalent states (validated via state hashes).

### Season pacing

- **Real-time**: A single season is simulated in seconds but represents months or
  years of in-world time.
- **Constraints**: Players must meet minimum resource thresholds (time, health,
  finances) before attempting high-impact intents. Cooldowns prevent repetitive
  grinding.
- **Consequences**: Each season evaluates stat growth/decay, relationship tensions,
  and latent goals (e.g., hidden burnout meter) to trigger optional crises or
  epiphanies.

## Agent ecosystem

| Phase | Agent | Responsibilities | Tooling |
| --- | --- | --- | --- |
| Intent normalization | `IntentWeaver` | Clusters player actions, enriches with context from memories, and expands into structured `IntentPayload`s. | Pydantic AI, PG Vector, Mem0 |
| Scenario simulation | `LifeStream` | Generates outcome candidates per intent bundle, calculating stat deltas and collateral events. | LangGraph workflow, Redis cache, Docling for reference data |
| Consistency check | `CanonKeeper` | Validates outcomes against game rules, ensuring balance and continuity before they enter the timeline graph. | Pydantic validators, Arcade policies |
| Narration | `StoryLore` | Produces reflective summaries, dialogue snippets, and UI strings tailored to the player's branch archetype. | Brave Search for cultural context, Ragas for eval |

LangGraph orchestrates the pipeline, allowing backpressure and retries. Langfuse
captures token usage and latency; Arcade enforces per-agent permissions (e.g.,
`StoryLore` can call Brave Search, others cannot).

## Character agents & living memory blocks

Every significant character (including the player avatar) is managed by a
dedicated persona agent. These agents are lightweight Pydantic AI workers that
own their subject's emotional model, preferences, and evolving life log. To keep
the simulation responsive, each persona maintains a stack of *memory blocks*—
structured payloads that summarize different aspects of the relationship from
their point of view.

### Memory block taxonomy

| Block | Owner | Purpose | Example fields |
| --- | --- | --- | --- |
| `IdentityProfile` | Static seed for each agent | Canonical backstory and personality scaffolding. | `origin_story`, `core_values`, `default_temperament`, `speech_register` |
| `TraitLedger` | Shared between player + NPC | Tracks RPG-like stats that modulate outcomes. Some traits (e.g., `self_confidence`) can be damaged or healed by events. | `stat_name`, `current_value`, `max_value`, `momentum`, `last_updated_by` |
| `AffinityMatrix` | Per pair of agents | Measures trust, comfort, respect, attraction on a 0–100 scale with decay curves. | `trust`, `comfort`, `chemistry`, `resentment`, `decay_rate` |
| `EventCapsule` | Rolling window per agent | Captures the most recent pivotal interactions (positive or negative) with embeddings for retrieval. | `event_id`, `timestamp`, `summary`, `emotional_tone`, `vector_embedding` |
| `LifeThemeSynopsis` | Persona agent | Dynamic narrative summary used during fast-forward montages to keep the agent's perspective coherent. | `current_arc`, `conflicts`, `aspirations`, `forecast` |

Each persona agent updates these blocks through hook methods invoked at the end
of a simulated season. Blocks live in Mem0 (for fast similarity retrieval) and
are persisted to PostgreSQL/PG Vector so rewinds preserve historical context.

### Update triggers & consequences

1. **Interaction intake** – When the player interacts with an NPC, the
   `IntentWeaver` enriches the resulting `IntentPayload` with a snapshot of the
   relevant memory blocks.
2. **Simulation outcome** – `LifeStream` produces raw stat deltas (e.g.,
   `player.charisma -5`, `npc.self_confidence -8`) and flags emotional beats
   ("felt betrayed", "felt supported").
3. **Persona reconciliation** – Each persona agent receives the deltas,
   adjusts its `TraitLedger`, and writes new `EventCapsule`s. The agent also
   recalculates the `AffinityMatrix` entry for the counterparty, applying
   multipliers based on temperament (e.g., stoic characters resist big swings).
4. **Summarization** – Persona agents compress recent capsules into an updated
   `LifeThemeSynopsis`, feeding future dialogue and decision heuristics.

The player avatar follows the same loop, ensuring their own self-perception can
diverge from raw stats (e.g., low confidence despite high charisma) and influence
future choices.

### Persona configuration lifecycle

- **Initialization**: When a session spawns a new NPC, its `IdentityProfile` is
  sampled from template archetypes (mentor, rival, soulmate, etc.) with seeded
  randomness to ensure replayability.
- **Session binding**: Memory blocks carry a `session_id` so multiple playthroughs
  can coexist. Blocks can be cloned when the player branches the timeline;
  persona agents then evolve independently per branch.
- **Degradation & healing**: Certain negative events (betrayal, neglect) can
  temporarily lock traits or reduce maxima (e.g., `max_trust`). Positive arcs can
  restore caps through explicit reconciliation intents or organic time decay.

By treating each important character as an agent with its own living memory
system, the game can deliver nuanced cause-and-effect without hand-authoring
every branch. Persona summaries also give the backend rich prompts when asking
LLMs to synthesize future scenes.

## Data & storage blueprint

| Concern | Storage | Notes |
| --- | --- | --- |
| Canonical timeline graph | PostgreSQL | Tables for nodes, edges, branch metadata. PG Vector columns store embeddings for similarity-based branch suggestions. |
| Relationship web | Neo4j + Graphiti | Tracks evolving ties between characters with weights for trust, romance, rivalry. |
| Long-term memory | Mem0 over PG Vector | Fast retrieval of narrative callbacks to maintain continuity. |
| Session cache | Redis | Stores active season intents, in-progress simulations, and rate limits. |

All persistent writes flow through the backend service, which exposes structured
REST/WebSocket endpoints (`/sessions/{id}/timeline`, `/sessions/{id}/fast-forward`,
etc.).

## Backend module scaffolding

```
backend/app/
├── main.py              # FastAPI init and router registration
├── api/
│   ├── timeline.py      # CRUD for nodes, edges, and branching operations
│   ├── sessions.py      # Session lifecycle (create, close, rewind)
│   └── agents.py        # Trigger agent workflows, stream status updates
├── domain/
│   ├── timeline.py      # Pydantic models for Node, Edge, Branch
│   ├── stats.py         # Attribute definitions, progression logic, caps
│   └── intents.py       # Player intents, validation, batching rules
├── services/
│   ├── simulation.py    # Orchestrates the agent pipeline per season
│   ├── storage.py       # Persistence adapters (Postgres, Redis, Neo4j)
│   └── telemetry.py     # Langfuse + Sentry integrations
└── agents/
    ├── workflows.py     # LangGraph graphs orchestrating IntentWeaver → LifeStream → ...
    └── tools.py         # Arcade-secured tool definitions
```

This layout keeps domain logic testable while making it easy to stub out agents for
offline testing.

## Frontend integration points

- **World streaming**: A WebSocket subscribes to timeline updates to animate the
  fast-forward montage (visual overlays, stat tickers, relationship charts).
- **Branch navigator**: Tree view component surfaces existing branches with key
  milestones (career promotions, family events). Players can bookmark nodes and set
  goals.
- **Intent planner**: A drag-and-drop interface where players stack intents into the
  next season. It provides previews of required resources and agent confidence
  estimates.
- **Reflection journal**: Captures AI-generated summaries plus player-written notes
  to encourage meta reflection; stored as part of the node payload.

## Testing strategy

1. **Domain unit tests**: Validate stat progression, resource constraints, and
   branch merging logic with Pytest.
2. **Simulation contract tests**: Stub agent responses to ensure the pipeline
   produces deterministic node/edge outputs given fixed seeds.
3. **Agent evaluation**: Use Ragas and custom metrics to score narrative coherence
   and goal alignment. Archive results in Langfuse dashboards.
4. **Frontend integration tests**: Leverage Playwright for timeline navigation,
   intent planning flows, and regression detection.

## Roadmap checkpoints

- **MVP**: Single protagonist, limited stat set (health, wealth, relationships,
  fulfillment) with 3 branch archetypes and manual timeline rewinds.
- **Alpha**: Introduce rival NPCs controlled by agents, unlock family and career
  storylines, add auto-merge suggestions for converging branches.
- **Beta**: Layer in multiplayer timelines (compare runs with friends), richer
  memories, and automated seasonal recaps delivered via email/webhooks.

This blueprint ensures each increment contributes toward a cohesive, inspectable
simulation that delivers the "Click"-inspired, fast-forwarded life experience.
