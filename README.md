# ABG Meetings & Events — one-page revamp mockup

A working, responsive homepage concept for American-British Global Meetings & Events.

**Live preview:** https://abg-meetings-revamp.vercel.app/  
**Public repository:** https://github.com/Go-Execution/abg-meetings-revamp

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite. `npm run build` creates a production bundle in `dist/`.
The linked Vercel project deploys updates from the `main` branch.

## Design direction

- **Aesthetic:** Editorial luxury with a global navigation motif.
- **Purpose:** Help potential clients understand ABG's event capabilities and start a conversation.
- **Visual anchor:** A lightweight interactive 3D globe, echoing the existing ABG identity.
- **DFII:** 14/15 (impact 5, fit 5, feasibility 4, performance 3, consistency risk 3).
- **Type:** Instrument Serif gives the messaging an expressive editorial voice; DM Sans keeps service information clear.
- **Color:** Deep navy, chalk white, and a restrained lilac accent drawn from ABG's current blue and purple brand.
- **Motion:** Globe movement and scroll reveals guide attention. Both are reduced or removed when the visitor requests reduced motion; a static globe appears if WebGL is unavailable.

## Content and imagery

The mockup reuses ABG's current headline, service categories, planning capabilities, differentiators, founder details, gallery imagery, journal topic, and contact details from [the live site](https://www.abgmeetingsevents.com/). Short supporting lines have been edited for the one-page layout. Gallery images are stored locally in optimized WebP format.

This is a front-end mockup. Contact actions open the visitor's email app or phone dialer; there is no form backend.
