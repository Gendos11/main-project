# BarberBook

BarberBook is a training frontend project for a barbershop booking system. It demonstrates React + Redux Toolkit slices, async thunks, a mock API layer, and localStorage persistence. The app is API-ready and structured for future backend integration.

## Features

- Public booking flow with weekly calendar and slot availability
- Services list with quick booking
- Barber search and filter by service
- Client bookings list with cancel
- Barber dashboard with weekly view and status updates
- Barber schedule editor with breaks
- Barber profile with default schedule
- Light/Dark theme toggle stored in localStorage

## Tech Stack

- React + Vite (JavaScript)
- Redux Toolkit + react-redux
- React Router
- ESLint (base)

## Getting Started

```bash
npm install
npm run dev
```

## Demo Accounts (Barbers)

- barber1@mail.com
- barber2@mail.com
- barber3@mail.com

## Deployment

Vercel:

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Use the default Vite build settings.
4. Deploy.

Netlify:

1. Push the repository to GitHub.
2. Create a new site from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`

## Demo Link

- Live demo: add your link here

## Tips

- Use the theme toggle in the header to switch light/dark mode.
- Edit your schedule in the Barber Schedule page.
