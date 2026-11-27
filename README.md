# Aninaw — Book Event Photographers

A clean booking website for hiring photographers for weddings, debuts, birthdays, corporate events, concerts and portraits.

## Features

- **Search** by event type, date and city from the home page
- **Browse** photographers with filters (event, date availability, city, sort)
- **Profiles** with gallery lightbox, packages, reviews and a live availability calendar
- **Book** with a validated request form and a booking summary
- **My bookings** — view, track and cancel requests (stored in the browser's localStorage)

## Tech

React 19 · TypeScript · Vite · Tailwind CSS · React Router · lucide-react

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

## Project structure

```
src/
  App.tsx              routes, page transitions, scroll handling
  types.ts             shared types
  data/photographers.ts  sample photographers, packages, events
  lib/bookings.tsx     booking store (React context + localStorage)
  lib/format.ts        currency/date helpers
  components/          Navbar, Footer, Logo, Calendar, PhotographerCard, Reveal
  pages/               Home, Photographers, Profile, Book, Confirmation, MyBookings
_legacy_src/           previous version of the app (kept for reference, not compiled)
```

Photographer data is sample data; there is no backend or payment processing yet.
