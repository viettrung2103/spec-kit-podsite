# podsite — Spec Kit Learning Sandbox

This repository is a learning project for `spec-kit`, using a real `.specify` workspace and agent-based workflows.

## What this project is for

`podsite` is a small static site project scaffolded to explore how Spec Kit structures a software design and delivery cycle.

The focus is on:

- learning how a Spec Kit repository is organized
- understanding `.specify` conventions and templates
- using Spec Kit commands such as `speckit.specify`, `speckit.plan`, `speckit.tasks`, and `speckit.implement`
- seeing how a constitution and workflow are defined for a static web project

## Key files and folders

- `.specify/` — Spec Kit workspace configuration, templates, workflows, and integrations
- `.github/agents/` — agent prompts and execution instructions used by Spec Kit integrations
- `.specify/memory/constitution.md` — project constitution for static site delivery rules
- `.specify/workflows/speckit/workflow.yml` — full SDD workflow definition for Spec Kit
- `.specify/extensions.yml` — extension hooks for pre- and post-command automation

## How to use this repo

The simplest learning path is:

1. Read `.specify/memory/constitution.md` to understand the project governance and goals.
2. Review `.specify/workflows/speckit/workflow.yml` to see the intended end-to-end cycle.
3. Run Spec Kit commands from the repository root if you have `speckit` installed:
   - `speckit.specify` — generate or refine a specification
   - `speckit.plan` — create a plan from the specification
   - `speckit.tasks` — generate tasks from the plan
   - `speckit.implement` — execute implementation guidance

> Note: This repository is primarily a learning sandbox and may not include a complete deployed site.

## Learning goals

- See how Spec Kit uses structured templates and agents to guide project work
- Understand how a static site project is expressed in Spec Kit
- Learn how to work with Spec Kit workflows, integrations, and review gates

## Notes

If you want to experiment with this repository, start by exploring the `.specify` folder and the agent files in `.github/agents/`.

For a deeper dive, inspect the `speckit` commands in `.specify/extensions/git` and the workflow definition in `.specify/workflows/speckit/workflow.yml`.
