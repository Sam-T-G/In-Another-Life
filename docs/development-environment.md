# Development Environment & Quality Gates

This handbook defines how we build, review, and ship features for **In Another Life**.
It pulls from mature software teams so that every iteration is stable, scalable, and
ready for future contributors.

## Engineering principles

1. **Player safety first** – avoid regressions that corrupt saves or timeline graphs.
2. **Deterministic simulations** – any agent or timeline change must be reproducible
   through logs and stored seeds.
3. **Progress over heroics** – prefer incremental improvements with tests over
   speculative rewrites.
4. **Automation everywhere** – the default answer to "did we run the checks?" should
   be "CI enforced it".
5. **LLM assistance is supervised** – coding copilots can propose code, but humans
   remain accountable for maintainability, security, and license compliance.

## Workstation prerequisites

| Capability                | Recommended tooling                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Python runtime            | CPython 3.11 (managed with `pyenv` or `asdf`)                                        |
| Node & package manager    | Node.js 20 LTS with `pnpm` for the Vite frontend                                     |
| Database & cache          | Docker Desktop or Colima for running PostgreSQL + PGVector, Redis                   |
| AI/Agent experimentation  | Poetry or uv-managed virtual envs for scratch pads, Claude Code / gpt-5-codex IDEs  |
| Browser tooling           | Playwright browsers installed locally for automation smoke tests                     |

Install Python requirements with:

```bash
make install
```

Frontend and agent workspaces will gain their own install scripts as they are
scaffolded. Until then, focus on backend checks to validate new contributions.

## Repository tooling map

| Area        | Tooling & configs                                   | Location                        |
| ----------- | ---------------------------------------------------- | ------------------------------- |
| Backend     | FastAPI, Ruff, MyPy, Pytest                          | `backend/`, `Makefile`, CI      |
| Frontend    | Vite, React, pnpm (incoming)                         | `frontend/` (scaffolding)       |
| Agents      | Pydantic AI, LangGraph, Mem0 (incoming)              | `agents/` (scaffolding)         |
| Docs        | Markdown ADRs, diagrams via Excalidraw/Figma exports | `docs/`                         |
| Automation  | GitHub Actions, Makefile, Code Rabbit reviews        | `.github/workflows/ci.yml`      |

## Required local checks

Run the full suite before every commit:

| Command           | Purpose                                                                    |
| ----------------- | -------------------------------------------------------------------------- |
| `make lint`       | Ruff static analysis across `backend/app`, enforcing PEP 8 + import hygiene |
| `make format`     | Apply Ruff formatter to Python sources                                     |
| `make typecheck`  | MyPy validation with FastAPI typing guards                                 |
| `make test`       | Pytest suite (unit + integration)                                          |
| `make check`      | Aggregates `lint`, `typecheck`, and `test` for convenience                 |

Future directories (frontend, agents) will extend these targets with workspace-specific
commands (`pnpm lint`, `pnpm test`, agent simulation harnesses). Contributors should
update this handbook when those checks land.

## Continuous integration

GitHub Actions mirrors the local workflow:

1. Checkout the repository.
2. Setup Python 3.11.
3. Install backend dependencies via `pip install -e backend[dev]`.
4. Run `make lint`, `make typecheck`, and `make test`.

Pull requests **must** pass CI before review. Failing pipelines block merges until
addressed. Additions to tooling (e.g., Playwright E2E suites or Langfuse smoke tests)
should be appended to the `ci.yml` workflow.

## Branching & release discipline

- **Default branch**: `main` (protected). Every commit travels through a PR.
- **Branch naming**: `<area>/<short-description>` (e.g., `frontend/movement-prototype`).
- **Commit hygiene**: prefer conventional summaries (`feat`, `fix`, `docs`, `chore`).
- **PR checklist**:
  - ✅ Story or doc link for context.
  - ✅ Screenshots or recordings for UI changes.
  - ✅ Tests added/updated, plus CI green.
  - ✅ Rollback plan (feature flag, config toggle, or documented mitigation).

Releases follow a "release train": weekly cut from `main`, tagged, and deployed to the
staging stack on Render. Production deploys only from validated staging builds.

## Review expectations

- Every PR gets at least one maintainer review.
- Reviewers enforce architectural boundaries (e.g., agents never bypass the backend API).
- Large refactors require RFCs in `docs/` before code lands.
- Security-sensitive changes (auth, payments) receive dedicated threat modeling notes.

## Observability & rollback readiness

- Feature flags (Arcade/LangGraph orchestrations) wrap experimental agent behaviors.
- SLOs: API p95 < 300ms, agent turn resolution < 2s, timeline replay determinism 100%.
- Alerts wired through Sentry and Langfuse. New code ships with dashboards or log
  queries that validate success metrics.

## Working with coding LLMs

1. Treat AI suggestions as proposals; read every line before committing.
2. Prompt for tests/documentation alongside implementation to avoid "code-only" fixes.
3. Capture tricky prompts/resolutions in follow-up ADRs for transparency.
4. Prefer composable, well-named functions over inline hacks—future agents may reuse
   your code as building blocks.

## Updating this handbook

When tooling evolves (e.g., frontend scaffolding, agent sandboxes, data migrations),
update both this document and any referenced configs. The README and architecture
blueprint link here so newcomers always see the latest expectations.
