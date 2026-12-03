# PulseWidget — A Lock Screen with a Pulse

An interactive mobile lock-screen widget prototype designed for live moments across sports, tournaments, and breaking news. Built to explore how a single adaptive widget slot can stay **calm by default** during a ~3-second glance while letting users go **one level deeper on demand** without unlocking the phone.

<p align="center">
  <img src="docs/pulse-widget-preview.gif" alt="PulseWidget preview: lock-screen widget switching events and opening the full-screen story view" width="360">
</p>

- **Live Prototype:** [pulse.hovavnuriel.com](https://pulse.hovavnuriel.com)
- **Embed Mode (Frameless):** `https://pulse.hovavnuriel.com/?embed=true`
- **Case Study:** [A Lock Screen with a Pulse](https://www.hovavnuriel.com/thoughts/a-lock-screen-with-a-pulse)

## Core UX & Interaction Model
- **Safe-Zone Hierarchy:** Anchored above the bottom gesture/biometrics zone so the wallpaper, lock-screen clock, and widget remain distinct.
- **Four States:** *Watch* (looping clip, live score, event feed), *Read* (expandable event detail), *Check Odds* (toggleable odds view), and *Immerse* (full-screen story view).
- **LIFO Story Stack:** Primary "Watch Live" CTAs open the latest (rightmost) story first, while top progress bars advance chronologically left-to-right.
- **Embed Mode (`?embed=true`):** Renders a chrome-free viewport (`100vw` × `100dvh`) with a minimal menu for switching events and screen modes inside external mockups or blog `iframe` containers.

## Project Structure
- `src/` — React + TypeScript prototype (`App.tsx`, `components/embed/EmbedApp.tsx`, layouts, lock-screen & story views, and event data).
- `public/videos/` — Looping background clips used across sample events.
- `android/` — Kotlin Glance lock-screen widget layouts and experiment files.

## Local Development
```bash
npm install
npm run dev           # Local dev server
npm run dev -- --host # Expose over local network for mobile device testing
npm run build         # Type-check and production build

---

Designed and built by [Hovav Nuriel](https://www.hovavnuriel.com), Head of Product Design · [Case study](https://www.hovavnuriel.com/thoughts/a-lock-screen-with-a-pulse) · [LinkedIn](https://www.linkedin.com/in/hovav/)
