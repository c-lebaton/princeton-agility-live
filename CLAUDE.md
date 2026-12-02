@AGENTS.md

# Princeton Agility: Live AI Experiment

This repo is built live in front of an audience (Scrum Masters and Agile Coaches) on screen share. Kickoff prompt for the live event: `docs/prompts/v3-kickoff.md` (v1 and v2 are kept for comparison).

## Rules for every change
- Never commit to `main`. One Trello card → one `feat/...` branch → one PR. Humans merge.
- Before editing files, give a 3-bullet plan so the audience can follow.
- Append, don't break. Don't rewrite or remove existing sections unless asked.
- Live backlog content lives in `lib/content.ts` (`roomObjectives`). Adding a card is a data change, not a layout change.
- Frame every Zoom response as Persona / Scenario / Experience, quoted exactly and anonymously (`docs/templates/intake-card.md`).
- Run `npm run build` before pushing. Each PR names its Trello card(s) and says what was and wasn't verified.
- Keep it short and readable: the audience sees every message.

## Trello board: AI Agility Backlog
Lists: Zoom Intake → Prioritized (To Do) → In Progress (PR Open) → Done (Live).

## Deploys
Vercel project `princeton-agility-live` (team c-leb's projects). Each PR gets a Preview URL; merging to `main` ships to https://princeton-agility-live.vercel.app.
