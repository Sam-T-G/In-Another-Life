# In Another Life

A branching, AI-assisted life simulation that blends reflective storytelling with
lightweight RPG mechanics. Players navigate a 2D world inspired by classic pixel
art adventures while balancing relationships, career, and personal growth.

## Repository structure

- `backend/`: FastAPI service that orchestrates sessions, agent calls, and data
  persistence.
- `frontend/`: Vite + React client (to be scaffolded) responsible for rendering the
  world and handling player input.
- `agents/`: Pydantic AI agent definitions, LangGraph workflows, and tool
  integrations that produce emergent narratives and maintain per-character
  memory blocks.
- `docs/`: Living documentation for architecture decisions, milestones, and
  design guidelines.

## Getting started

Begin with [`docs/architecture.md`](docs/architecture.md) for the high-level
roadmap, then dive into [`docs/simulation-design.md`](docs/simulation-design.md)
to understand how branching timelines, agents, and the fast-forward mechanic fit
together. Review the Chroma Awards sponsor strategy in
[`docs/hackathon-sponsor-integration.md`](docs/hackathon-sponsor-integration.md)
to see how the hackathon requirements map onto upcoming milestones. Consult the
engineering playbook in
[`docs/development-environment.md`](docs/development-environment.md) for
day-to-day workflow expectations.

## Contributing

Ready to help? Start with the shared norms in
[`CONTRIBUTING.md`](CONTRIBUTING.md) to learn how we branch, test, and review
features. Each milestone will be introduced through focused pull requests so the
system can evolve incrementally.
