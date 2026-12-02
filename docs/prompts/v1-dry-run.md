# Kickoff prompt v1 (dry run, Nov 24, 2026)

This is the exact first prompt we gave Claude in the dry run. v2 (`v2-session-2.md`) is the revised version for the live event.

---

# Princeton Agility Live Workshop — Build Spec & AI Context

## 1. Context of the Experiment
We are running a live, 45-minute "Hands-on Workshop" for Princeton Agility (audience: Scrum Masters & Agile Coaches).
- **The Premise:** No slides, no pre-baked deck. The experiment *is* the event.
- **The Goal:** Prove that Agile fundamentals (psychological safety, backlog prioritization, tight feedback loops, PR reviews) make AI dramatically more effective. We will take live attendee input from Zoom Chat, turn it into prioritized Trello backlog items, build features live in this repo, review via Vercel Preview URLs, and ship to production in real time.
- **The Permanent Artifact:** This site will remain live after the session as a takeaway resource for attendees, including the Agnostic AI Build Spec template.

## 2. The Agnostic Approach to AI Problem Solving
Whenever we ingest raw attendee feedback from Zoom Chat to create Trello cards or build site sections, structure every item around these three pillars:
- **Persona:** Who is experiencing this? (e.g., Non-technical Scrum Master, Agile Coach)
- **Scenario:** What exact friction, fear, or roadblock are they facing right now?
- **Experience (Value Outcome):** What does success look like, and what information/resources give them their *next best step*?

## 3. Initial Site Architecture (Starter Shell)
Build a clean, fast, mobile-friendly single-page app (Next.js + Tailwind CSS, zero external database dependencies) with these starter sections:
1. **Hero:** Title ("Princeton Agility: Live AI Experiment"), brief subtitle explaining that this page is being built live from the room's Zoom Chat, and a link to Caleb's sites (gigaton.ai, soshur.com, c-lebsounds.com).
2. **Room Objectives (Live Backlog):** A clean grid/card section (starts with a "Waiting for live Zoom Chat intake..." placeholder) where we will inject the prioritized Persona/Scenario/Experience cards during the workshop.
3. **The Agnostic Build Spec (Takeaway):** A copyable/readable card displaying our Persona / Scenario / Experience framework so attendees can steal it for their own teams.
4. **Resources & Experiments:** A section for links we mention live (3D Pedal Board story, Discord/Rawkn Betty workflow, etc.).

## 4. Strict Workflow Rules for Live Demo
1. **Never commit directly to main.** Always create a short, descriptive feature branch (e.g., feat/room-objectives-1).
2. **Explain before coding:** Before editing files, give a 3-bullet summary of your plan so the audience can follow along.
3. **Append, don't break:** Keep changes modular and visually clean. Never overwrite existing sections unless explicitly asked.
4. **PR-Ready:** After making changes, commit cleanly and prepare a concise Pull Request title and description referencing the Trello card so we can review the Vercel Preview URL live on Zoom.

We've posted the question in Zoom and it is this, this is what we'll be collecting responses for. "What is your biggest roadblock, fear, or curiosity regarding AI in your day-to-day work?"
