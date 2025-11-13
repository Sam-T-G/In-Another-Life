# In Another Life Project Blueprint

## Vision

Create a contemplative, replayable life simulation that balances narrative agency
with game-like structure. The experience should juxtapose short-term decisions with
long-term consequences across relationships, career, and personal growth.

## High-level system

- **Frontend**: Vite + React SPA rendered as a top-down 2D world reminiscent of
  classic RPGs. Tailwind CSS and ShadCN components supply a consistent visual
  language. Client state mirrors the authoritative simulation graph maintained by
  the backend and agents, enabling deterministic replays of fast-forwarded life
  sequences.
- **Backend**: FastAPI service orchestrating game sessions, managing persistence,
  and acting as the broker between human players and autonomous AI agents. The
  service exposes a timeline graph API for fetching, annotating, and rewinding
  branches while enforcing turn/season pacing rules.
- **Agents**: Pydantic AI-based agents coordinated through LangGraph, secured with
  Arcade, and monitored via Langfuse. Agents collaborate to produce branching
  storylines, interact with player state, and evolve over time. Each major
  character is backed by a persona agent that curates dynamic memory blocks
  (identity, traits, affinities, recent events) while specialized workflow agents
  handle event ideation, consequence evaluation, and narration so their outputs
  can be audited and replayed.
- **Data & Memory**: PostgreSQL + PG Vector (hosted via Neon/Supabase) for
  canonical state and vector search. Redis provides low-latency caching. Mem0 and
  Neo4j/Graphiti capture long-term memories and relationship graphs.
- **Observability & Tooling**: Langfuse for agent telemetry, Sentry for runtime
  monitoring, and Code Rabbit for CI feedback. Render and Docker handle deployment
  automation alongside GitHub Actions.

## Near-term milestones

1. **Foundational scaffolding** (this change): establish backend entrypoint,
   directory structure, and documentation to guide incremental development.
2. **Timeline design & simulation loop**: formalize the branching graph schema,
   event lifecycle, and stat progression rules (see `docs/simulation-design.md`).
3. **Frontend prototype**: spin up Vite + React workspace with a placeholder map
   and movement controls that consume the timeline graph API.
4. **Agent integration**: introduce Pydantic AI agents with LangGraph-managed
   interactions, progressively layering RAG and memory components.
5. **Live operations**: connect observability, security, and deployment pipelines
   for production readiness.

## Further reading

- [`simulation-design.md`](simulation-design.md): detailed breakdown of the
  branching timeline engine, agent responsibilities, and data contracts.
- [`hackathon-sponsor-integration.md`](hackathon-sponsor-integration.md):
  Chroma Awards-specific plan for weaving sponsor technologies into milestones
  and demos.
- [`development-environment.md`](development-environment.md): engineering
  playbook covering local setup, automation, and release discipline.
