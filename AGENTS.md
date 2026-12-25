# AGENTS.md

Instructions for coding agents (Claude Code, Codex and others). Users of the package: see [README.md](README.md).

## Project

`used-pm` detects which package manager runs the current process by reading `npm_config_user_agent`. It is published to npm, without runtime dependencies. The whole library is `src/index.ts`.

## Stack and toolchain

- **Vite+ is the only toolchain** (`vite-plus`, CLI `vp`): `vp check` (format, lint, types), `vp fmt`, `vp lint`, `vp test`, `vp pack` (library build).
  - Configure only in `vite.config.ts`: the `fmt`, `lint`, `pack`, `staged` and `test` blocks.
  - Do not add `vitest.config.ts`, `tsdown.config.ts`, `.oxlintrc.json`, `.oxfmtrc.json`, ESLint, Prettier, Husky or lint-staged.
  - Tests import from `vite-plus/test` (lint rule `vite-plus/prefer-vite-plus-imports`).
- **The build** (`vp pack`) writes ESM (`dist/index.mjs`) and CommonJS (`dist/index.cjs`). `require('used-pm')` returns the function itself, so `cjsDefault` must stay on and `src/index.ts` must keep a single default export.
- **pnpm 12** with `catalogMode: strict`: every dependency is `"catalog:"` in `package.json`, versions live only in `pnpm-workspace.yaml`.
  - Run `pnpm check:catalog` and `pnpm check:vite-plus` after touching dependencies. The Vite+ versions (`vite-plus`, `vite`, `vitest`, `@vitest/coverage-v8`) move together.
- **Node.js 26** (`.node-version`) for development and CI.
- **Git hooks** live in `.vite-hooks/` and are installed by `pnpm install` (`prepare`: `vp config`).

## Commands

| Task                             | Command                                      |
| -------------------------------- | -------------------------------------------- |
| Install                          | `pnpm install`                               |
| Format, lint, types              | `vp check` (`vp check --fix` fixes)          |
| Tests once, with coverage        | `vp test run --coverage`                     |
| Build                            | `vp pack`                                    |
| Catalog and Vite+ version checks | `pnpm check:catalog`, `pnpm check:vite-plus` |
| Commit (czg)                     | `pnpm commit`                                |

A change is done when `vp check` reports 0 errors and 0 warnings, `vp test run` passes and `vp pack` builds.

## Conventions

- Commit messages follow Conventional Commits (`@mheob/commitlint-config`).
- Creating a GitHub release publishes to npm through trusted publishing (OIDC, `id-token: write`, configured on npmjs.com for `release.yml`), without an npm token. The workflow's file name must stay `release.yml`.
