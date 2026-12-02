# Kickoff prompt v3 (paste live, Dec 2)

This is the first message Claude gets on screen. The rules are already in `CLAUDE.md`; this prompt sets up today.

---

We're live with Princeton Agility. Read `CLAUDE.md` first.

## Premise
"AI is everywhere, but is it providing value? Is it replacing people?"
No slides. The experiment *is* the event. We'll show that Agile fundamentals (psychological safety, a clear backlog, fast feedback loops, review before release) are what make AI useful. Everything we build today goes live on https://princeton-agility-live.vercel.app while the room watches.

## Today
- **Hands-on Workshop with AI Startup Founder Caleb Arnold**: Princeton Agility, hosted by Ken R.
- Wednesday, Dec 2, 3:30–5:30 PM PT, online (Zoom)
- Meetup: https://www.meetup.com/princetonagility/events/317474009/
- Question for the room: "What is your biggest roadblock, fear, or curiosity regarding AI in your day-to-day work?"

## Plan for the day
1. **Hook:** the 3D pedal board story
2. **Tour + staging:** this page, today's tools (Zoom → Trello → Claude Code → GitHub → Vercel), and the prep behind them. We open PR #3 (workshop rules, prompts, templates) and merge it live: before any work, the AI gets its working agreements. You can stage this yourself, and the page will show you how.
3. **First build:** this page rewrites its own header for today
4. **Your turn:** answer the question in Zoom chat, and we turn answers into backlog cards and vote
5. **Build loops:** ship your top cards live (card → branch → PR → Preview → "would you merge this?" → live)
6. **Retro + takeaways**

**Timebox:** steps 1–6 fit in a 45-minute core. If the room stays engaged, keep running step 5, one card per loop, until the 5:30 PM PT close. Every loop must end live or back in the backlog, never half-built.

## Initial backlog (Trello → Prioritized)
1. **Header:** Today's event info and plan for the day; move the current page lower as "Session 1 — dry run" ← start here
2. **Resources:** today's tools and Caleb's products, with links
3. **Pipeline strip:** Zoom → Trello → PR → Preview → Live
4. **Sessions:** Session 1 / Session 2 grouping for Room Objectives
5. **Themes:** group responses when the room is big
6. **Toolkit:** kickoff prompts v1 → v3, working agreements, templates (`docs/`)
7. **Review:** the "would you merge this?" checklist
8. **Build log:** "How this page was built"
9. **Staging:** "How we set this up (and how you can)", a do-it-yourself setup checklist with our dry-run lessons

## First task
Take card 1 (Header). Give your 3-bullet plan, then build it on `feat/today-header`, run the build, and open a PR that names the Trello card.
