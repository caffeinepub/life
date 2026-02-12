# Specification

## Summary
**Goal:** Build a 2D decision-based life simulation game titled "Life" with character creation, continuous scenes, nationality-based occupations, and per-user saved progress.

**Planned changes:**
- Create a Character Creation flow (name, nationality, and at least 2 cosmetic attributes) that starts a new playthrough.
- Implement the core continuous scene game loop UI showing life stage, age/year, narrative text, and 2–4 choices that advance the story without reloads, plus a confirmed restart control.
- Add a life-stage scene system with at least 4 stages (Childhood → Teen → Adult → Senior), simple branching based on prior decisions, and a persisted Decision History log.
- Implement nationality-filtered occupation selection at the appropriate stage, including a Korea/Korean set with exactly “K-pop idol” and “Mochi maker”, plus a fallback when no occupations are configured.
- Add authenticated per-user persistence (Internet Identity) in a single Motoko actor with stable storage, and backend methods to create/load/apply decision/reset; auto-resume saved games on login.
- Apply a coherent, distinctive UI theme across all screens (avoid blue/purple as primary colors).
- Add and render generated static image assets from `frontend/public/assets/generated` (no backend image serving).

**User-visible outcome:** A player can log in, create a character, play through continuous life scenes by making decisions, choose a nationality-based occupation at the right time, view their decision history, and leave/return later to resume the same saved life.
