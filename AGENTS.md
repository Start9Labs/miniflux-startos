# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep Set Admin Password a store write; the `admin-password` oneshot in `main.ts` applies it.**
  Don't route rotation through Miniflux's REST API, which needs the current password.
- See `UPDATING.md` before bumping the upstream image tag.
