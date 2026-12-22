# Krish Travels – Waiting Zone

A lightweight, offline-ready, mobile-friendly waiting-time web app (PWA) for Krish Travels customers.

## Features
- **Language Toggle (`தமிழ்` / `Tanglish`)**: Instant switch between Tanglish and pure Tamil script across the entire app (saved in `localStorage`).
- **Light / Dark Mode**: Theme toggle persisted in `localStorage`.
- **Quiz tab**: 5-question travel personality quiz with bus animation, boarding pass result (copy, WhatsApp share, PNG download, trip enquiry), destination spinner with travel highlights, and a saved pre-trip packing checklist.
- **Games tab**: Memory Match (timer + best moves), *Idhu entha ooru?* (8 Tamil Nadu riddles), and *Ooru Scramble*.
- **Padikka tab**: 10 verified Thirukkurals with Kural number, Adhigaram, Tanglish & Tamil meanings, WhatsApp share, free reading links, and Tamil Nadu travel tips.
- **Kettukko tab**: Offline ambient sounds (Rain, Ocean waves, Night ride via Web Audio API) plus Spotify embeds/search links.
- **Amaithi tab**: Guided breathing exercise with 1 / 2 / 5 minute countdown timer and round counter.
- **Office Location & Review**: Google Maps directions + Google Review / WhatsApp feedback card.
- **Printable QR Poster (`qr.html`)**: Ready-to-print bus-stand / office QR poster with customizable URL and Tamil/Tanglish toggle.
- **PWA (Offline App)**: Installable via `manifest.json`, `sw.js`, and generated app icons (`icon-192.png`, `icon-512.png`).

## Files
- `index.html` — Main Waiting Zone web app
- `qr.html` — Printable QR Code Poster
- `manifest.json` — PWA manifest
- `sw.js` — Service worker for offline caching
- `logo.png`, `icon-192.png`, `icon-512.png` — Branding & app icons
- `README.txt` — Quick edit guide for phone, WhatsApp, Maps, Review, and Spotify links

## Live Hosting (GitHub Pages)
Push to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)**.
