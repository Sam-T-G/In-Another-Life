# Contributing to In Another Life

Welcome! This guide summarizes how to collaborate effectively. For a deeper dive into
quality gates and environment expectations, see
[`docs/development-environment.md`](docs/development-environment.md).

## Getting started

1. Fork the repository and clone your fork.
2. Create a Python 3.11 virtual environment (`pyenv`, `asdf`, or `venv`).
3. Run `make install` to install backend dependencies with development tooling.
4. Follow the branch naming convention `<area>/<short-description>`.

## Working on changes

- Keep commits small and purposeful. Use conventional prefixes when possible
  (`feat:`, `fix:`, `docs:`, `chore:`).
- Every code change ships with relevant tests and documentation updates.
- When touching agents or timeline logic, describe determinism/rollback strategies in
  the PR description.

## Required checks

Before pushing, run the full suite:

```bash
make check
```

Add additional workspace-specific checks (frontend, agents) as those surfaces grow.

## Pull request checklist

- [ ] Linked issue or context summary.
- [ ] Tests cover new behaviors and existing suites pass.
- [ ] Screenshots or recordings for any UI/UX change.
- [ ] Updated docs or ADRs when architecture shifts.
- [ ] Rollback/feature-flag plan documented when behavior is risky.

## Code review expectations

- At least one maintainer must approve before merge.
- Address all feedback or open follow-up issues when deferring work.
- Keep discussions polite, curious, and focused on player impact.

Thanks for helping us build a thoughtful, reliable life simulation experience!
