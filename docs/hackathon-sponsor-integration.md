# Chroma Awards Sponsor Integration Blueprint

This document outlines how the **In Another Life** project will align with the
Chroma Awards hackathon and highlight sponsor technologies throughout the
experience. It extends the simulation and architecture plans by mapping sponsor
resources to concrete deliverables across gameplay, infrastructure, AI agents,
and developer tooling.

## Goals for hackathon alignment

1. **Maximize sponsor coverage** by weaving eligible technologies into the core
   product narrative rather than treating them as optional add-ons.
2. **Showcase differentiators** through demos and write-ups that explain how the
   life simulation uniquely benefits from each sponsor's capabilities.
3. **Document compliance** so judges can quickly verify which sponsor criteria
   are satisfied and how.

## Sponsor implementation matrix

| Sponsor / Technology | Planned Usage in "In Another Life" | Milestone Touchpoints |
| --- | --- | --- |
| **Chroma** | Anchor branding for the hackathon build, ensuring UI themes and presentation decks cite Chroma Awards inspiration. | Demo presentation, landing page assets. |
| **PostgreSQL + PG Vector (via Neon)** | Primary timeline graph, stat ledgers, and memory embeddings. Neon serverless Postgres lets branches scale elastically while PG Vector powers stat and memory similarity searches. | Backend Milestone 2 (timeline schema), Milestone 4 (agent retrieval), Ops rollout (Neon project IaC). |
| **Supabase** | Rapid session auth and storage for user-generated session configs, tying Supabase Auth and Storage buckets into the player onboarding flow. | Frontend Milestone 3 (auth prototype), Backend Milestone 5 (cloud deployment). |
| **Redis** | Low-latency cache for in-progress season simulations, enabling responsive rewind/fast-forward interactions. Redis-backed rate limits also keep AI tool usage predictable. | Backend Milestone 2 (simulation loop), Load testing sprints. |
| **LangChain + LangGraph** | LangGraph orchestrates the multi-agent workflows (IntentWeaver → LifeStream → CanonKeeper → StoryLore). LangChain tooling supplements retrieval and agent testing harnesses. | Agent Milestone 4, Evaluation sprints. |
| **Pydantic AI** | Defines persona agents and ensures structured I/O contracts for every tool call. Memory blocks (IdentityProfile, TraitLedger, etc.) are typed via Pydantic models. | Agent Milestone 4 (persona agents), Memory system iterations. |
| **Arcade** | Governs tool access for agents, enforcing which personas can trigger sensitive operations (e.g., editing financial history vs. viewing social feeds). | Security pass before public playtests. |
| **Langfuse** | Central telemetry hub capturing token counts, latencies, and anomalies across agent runs. Supports post-hackathon analytics. | Continuous integration, Demo dashboards. |
| **Docling** | Parses structured references (e.g., resumes, travel itineraries) to seed realistic life events during simulation seasons. | Content ingestion sprint. |
| **Crawl4AI** | Harvests live culture and news snippets to keep timeline events fresh, feeding the simulation RAG layer. | Dynamic event generator milestone. |
| **Mem0** | Stores long-term memory blocks per persona so the simulation can recall formative events even after branching. Integrates with PG Vector. | Memory persistence implementation. |
| **Neo4j + Graphiti** | Maintains the evolving relationship graph across characters, enabling rich visualization of social webs and conflict patterns. Graphiti streamlines ingestion and query patterns. | Visualization milestone, Relationship AI tuning. |
| **Ragas** | Evaluates RAG-powered narratives for faithfulness and relevance, providing automated reporting for timeline branches. | QA automation sprint. |
| **Brave Search** | Supplies general knowledge augmentation for agent prompts, especially for StoryLore's cultural references and IntentWeaver's planning suggestions. | Narrative content pipeline. |
| **Ampify** | Handles social media-style engagements when the simulation explores influencer or networking arcs, allowing auto-post generation and analytics. | Career storyline expansion. |
| **Bright Data** | Provides compliant data gathering for market or demographic research when agents project career outcomes or cost-of-living adjustments. | Economic scenario modeling. |
| **Playwright** | Powers automated playthrough tests and browser-based visual regression for the 2D map. | Frontend testing baseline. |
| **Browserbase** | Enables remote, reproducible gameplay demos controlled by AI agents for presentation-ready simulations. | Demo automation sprint. |
| **FastAPI** | Core backend framework delivering REST and WebSocket endpoints for the timeline graph, agent orchestration, and session management. | Backend Milestone 1 onward. |
| **Auth0** | Enterprise-ready authentication option for team and judge accounts accessing production demos. Complements Supabase Auth for public testers. | Deployment hardening phase. |
| **React + Vite + ShadCN + Tailwind CSS** | Frontend technology stack delivering the overworld client, UI components, and responsive styling aligned with hackathon branding. | Frontend Milestone 3+ |
| **Lovable** | Agent-assisted UI builder for rapid iteration of interface concepts, ensuring faster sponsor-themed landing pages. | UI design sprints. |
| **Streamlit** | Alternate prototype surface for sharing agent behaviors and timeline analytics with judges in a dashboard format. | Data storytelling milestone. |
| **Sentry** | Runtime monitoring for backend and frontend, capturing errors during live demos. | Ops readiness sprint. |
| **Stripe** | Powers optional in-game economy experiments (e.g., DLC or donation flows) demonstrating monetization readiness. | Monetization experiment. |
| **Render** | Automated deployment for staging environments with infrastructure-as-code YAML pipelines. | DevOps milestone. |
| **Google Cloud Platform** | Hosts serverless cron jobs (Cloud Functions/Run) for periodic agent retraining and data refresh tasks. | Scalability phase. |
| **RunPod** | Provides GPU-backed inference endpoints for heavier local models or fine-tuned persona agents. | Advanced AI features milestone. |
| **DigitalOcean** | Alternative self-managed deployment target for open-source enthusiasts, hosting community editions of the game. | Community edition rollout. |
| **Docker** | Packaging consistent dev environments for backend, frontend, and agent services to satisfy reproducibility requirements. | From day one. |
| **GitHub Actions** | CI/CD automation running linting, tests, and container builds, with artifacts deployed to Render or Docker registries. | Continuous delivery pipeline. |
| **Pytest + Jest** | Primary testing frameworks for backend Python modules and frontend TypeScript logic. | Testing sprints. |
| **Code Rabbit** | AI-driven code review integrated into GitHub PRs to showcase responsible automation. | Repository governance. |
| **Open WebUI + CRXNG + Ollama** | Local-first tooling for offline playtesting of agents, enabling privacy-conscious gameplay experiments. | Offline mode milestone. |
| **Caddy** | Automatic HTTPS for self-hosted deployments, simplifying judge-accessible demos. | DevOps milestone. |

## Cross-sponsor scenario highlights

- **Career arc sprint**: Combines Bright Data for labor insights, Brave Search for
  cultural references, Ampify for networking outcomes, and Stripe for optional
  side-hustle monetization. Persona agents adapt via Mem0 and PG Vector.
- **Relationship rewind event**: Uses LangGraph-orchestrated agents, Neo4j for
  relational context, and Supabase auth to gate player decisions. StoryLore taps
  Brave Search to ground emotional beats.
- **Wellness intervention**: Redis-backed fast-forward queue triggers RunPod-hosted
  wellness coach models. Ragas validates narrative fidelity; Sentry monitors
  anomalies during demos.

## Roadmap additions for hackathon judging

1. **Sponsor verification appendix** in final presentation deck mapping each demo
   clip to a sponsor integration bullet.
2. **Telemetry dashboards** in Langfuse and Supabase to share real-time stats with
   judges during the showcase.
3. **Deployment checklist** ensuring Render, GCP, and DigitalOcean targets are
   accessible with Caddy-managed HTTPS and Auth0-protected admin panels.

## Next steps

- Derive implementation tickets from this matrix and queue them in project
  management tooling (e.g., Arc for AI agent tasks, GitHub Projects for dev work).
- Prioritize milestones that unlock multi-sponsor demos (Career arc sprint,
  Relationship rewind event) before single-sponsor edge cases.
- Update demo scripts so every showcased mechanic explicitly references the
  relevant sponsor-backed capability.

