# Rosélle – Creative Agency Website

Front-end technical assignment: a responsive, animated 3-page website built from the Rosélle designs.

**Stack:** Next.js 16 (App Router) · React 19 · JavaScript (no TypeScript) · Tailwind CSS v4 · GSAP 3 + ScrollTrigger (`@gsap/react`) · Redux Toolkit

## Run it

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Pages

| Route          | Sections |
| -------------- | -------- |
| `/`            | Sticky header + GSAP mobile menu, Hero (staggered text reveal, floating/parallax/mouse-follow decor, email signup), Partners preview (API, pinned horizontal scroll on desktop), "Making it big" / "We do it for you", How We Work preview (3 synced steps), Customer reviews (API carousel, arrows, keyboard, swipe), Charity, Contact / Join |
| `/partners`    | Hero (CTA scrolls to the enquiry form), Meet Our Partners (API grid), Brands & Creators (opposite-direction reveals, CTAs preselect an interest), Better Together / More Than Collaboration, Collaboration Opportunities (API accordion, one open at a time), Partnership Journey (scrubbed connecting line), **Collaborate With Us (Redux)**, FAQs (API), Partnership Enquiry form, Contact / Join |
| `/how-we-work` | Hero, "Making it big" / "We do it for you", Built for Your Growth (3 benefits, icon hover), Our Creative Process (pinned ScrollTrigger on desktop, vertical reveal on mobile), Ready to Make Your Mark, FAQs + Enquiry form (reused from Partners), Contact / Join |

## Mock API (Next.js route handlers, JSON data, no database)

| Method | Endpoint             | Notes |
| ------ | -------------------- | ----- |
| GET    | `/api/partners`      | `src/data/partners.json` |
| GET    | `/api/testimonials`  | `src/data/testimonials.json` |
| GET    | `/api/opportunities` | `src/data/opportunities.json` |
| GET    | `/api/faqs`          | `src/data/faqs.json` |
| POST   | `/api/subscribe`     | `{ email }` → 201, 409 if already subscribed, 422 on invalid data |
| POST   | `/api/enquiries`     | `{ fullName, email, company, website?, partnershipTypes[], budget?, message, consent }` → 201 or 422 |

Responses are `{ success: true, data }` or `{ success: false, message, errors? }`. Each request has a small random delay so loading states are visible.

**Previewing states**

- Add `?simulate=error` or `?simulate=empty` to any GET endpoint to see the error / empty JSON (the UI shows a retry button or an empty message for these).
- Submitting either form with an email that starts with `fail@` (for example `fail@test.com`) returns a server error so you can see the error state.
- Validation runs on the client **and** again on the server (`src/lib/validation.js` is shared).

## Redux Toolkit (Collaborate With Us)

`src/store/slices/collaborationSlice.js`

- Actions: `addInterest`, `removeInterest`, `toggleInterest`, `setInterests`, `clearInterests`, `hydrateInterests`
- Selectors: `selectSelectedIds`, `selectSelectionCount`, `selectSelectedInterests`, `selectIsSelected(id)`
- No duplicates (ids are de-duplicated in every reducer)
- Persisted in `localStorage` (`roselle:collaboration-interests`) and restored after hydration
- The enquiry form's **Partnership type** field reads and writes the same Redux state, so the cards, the "Your Selection" panel and the form always stay in sync. Selections are cleared after a successful submission.

## Animation notes

- Every GSAP effect runs inside `useGSAP` (a scoped `gsap.context`), so tweens and ScrollTriggers are reverted on unmount and route change. Manual listeners are removed in cleanups.
- `gsap.matchMedia()` gates animations on `prefers-reduced-motion: no-preference` and on desktop / mobile breakpoints. With reduced motion, content is shown immediately and the pinned process becomes a simple list.
- Reusable hooks: `useReveal`, `useListReveal`, `useDecorAnimations` (float / spin / parallax via `data-*` attributes), `useMouseParallax`, `useSwipe`, `useApi`, `useActiveSection`, `useScrollTo`, `useScrolled`, `useMediaQuery`.

## Project structure

```
src/
  app/                 routes, layout, global styles, API route handlers
  components/
    layout/            Header (sticky + mobile menu), Footer
    ui/                Button, Logo, Decor, EmailForm, Accordion, Dropdown, Icons, StatusBlock…
    shared/            Sections reused across pages (PlatformStory, ContactJoin, FaqSection, EnquiryForm, CtaBanner, PartnerCard…)
    sections/          Page-specific sections (home, partners, how-we-work)
  data/                Mock JSON data
  hooks/               Custom React hooks
  lib/                 GSAP setup, API client, validation, shared content
  store/               Redux store, provider and slices
public/images/         Design assets (cut from the provided 1512px design exports)
```

## Notes on the design

- Desktop layouts are built on the 1512px design frame (1192px content width) and the mobile layout on the 390px frame.
- Images and 3D icons were exported from the provided design PNGs at 1x, because the Figma file could not be read programmatically. Replacing the files in `public/images/` with 2x Figma exports (same names) will make them sharper on retina screens.
- There is no Figma frame for the Partners page or the Collaborate With Us section, so those use the same type scale, colours, cards and decorations as the rest of the site.
