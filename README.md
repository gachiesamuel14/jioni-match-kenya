# Jioni Match Kenya

Location-based online dating platform for people in Kenya.

## Features
- User profiles with photos, bio, interests, county, tribe, religion, lifestyle
- Location-based discovery (GPS / county matching)
- Swipe / like matching
- Chat (UI ready)
- Filters: distance, age, county, interests
- Safety / report system (planned)
- Kenya-specific: Sheng vibes, M-Pesa ready, student/professional/church modes

## Tech Stack
- Frontend: Next.js (App Router) + Tailwind CSS
- Hosting: Netlify
- Backend (recommended next): Supabase or Firebase for auth, DB, realtime chat, storage
- Maps: Google Maps or browser Geolocation API

## Getting Started
1. Clone the repo
2. `npm install`
3. `npm run dev`
4. Deploy to Netlify by connecting this GitHub repo

## Next Steps for Full App
- Integrate Supabase for auth, profiles, matching algorithm (distance calc with lat/lng)
- Photo uploads to Supabase Storage
- Real-time chat with Supabase Realtime
- Notifications
- M-Pesa for premium
- Geolocation permission and nearby query

Built for Kenyans to connect safely nearby.
