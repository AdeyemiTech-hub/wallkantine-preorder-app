# Wallkantine – lunch pre-order app

A mobile-first prototype for a public canteen: guests pre-order their lunch before it sells out, and the kitchen sees live how much to cook.

![Screens](docs/screens.png)

▶️ **Showcase video:** [docs/showcase.mp4](docs/showcase.mp4)

## The problem
The canteen's most popular dishes regularly sell out before closing time, while the kitchen tries hard not to cook too much and waste food. Guests can't see what's left, and the kitchen can only guess.

## What the app does
- **Weekly menu** (Monday–Thursday) with a day picker
- **Live portion meter** on every dish: turns red when a dish is nearly gone
- **Tray builder** – the signature interaction: tapping a dish drops it into the right compartment of a real canteen tray (main, soup, dessert)
- **Pickup slots** from 12:00 to 13:30, with full slots blocked
- **Pickup ticket** with a code, time and counter
- **Kitchen view** – pre-orders against planned portions per dish, nearly sold-out dishes flagged, pickups per time slot

## Tech
- React 19 + TypeScript
- [Motion](https://motion.dev) for the spring animations (tray drop, shared-layout pills, screen transitions)
- Vite, built to a single HTML file for instant hosting
- Bricolage Grotesque + Instrument Sans

```
src/
  data/menu.ts             weekly menu, portions, pickup slots
  components/TrayGraphic   the canteen tray with animated compartments
  components/PortionMeter  live "portions left" bar
  screens/                 Today, TrayScreen, Ticket, Kitchen
```

## Run it
```bash
npm install
npm run dev      # local dev server
npm run build    # single-file build in dist/index.html
```
Open with `?film` to render the bare 390×844 phone screen (used to record the showcase video).

## Notes
Concept prototype by **Aetherbyte**. Dish photos are AI-generated sample images; prices and portions are example data.
