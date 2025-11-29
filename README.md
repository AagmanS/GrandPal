# GrandPal — The smart companion for the Golden Generation

GrandPal is an empathetic AI agent designed specifically for digital literacy and safety. It acts like a "protective grandchild" that lives in a senior's pocket — protective, hyper-simple, and visually clear.

---

## About this repository

This project is a migration of the original GrandPal Streamlit (Python) app to **Next.js (TypeScript/React)**. The migration keeps the same core features but rebuilds the frontend using modern web technologies for better UX and maintainability.

---

## Key Features

1. **Scam Shield** — Analyze images of messages/emails/websites for potential scams.  
2. **Jargon Simplifier** — Translate technical text into simple analogies.  
3. **Reply Writer** — Generate message drafts in a customizable tone.  
4. **Pill Pal** — Read and interpret medicine labels from photos.

---

## Improvements & Highlights

- Dedicated **API Key Setup** page with instructions and secure localStorage handling.
- Clean, senior-friendly UI: large fonts, clear buttons, strong contrast.
- Smooth animations using **Framer Motion** and accessible interactions.
- Results formatted as plain text for easier reading (no stray markdown symbols).
- Navbar navigation with all features accessible on mobile & desktop.
- Type safety with **TypeScript**, responsive design using **Tailwind CSS**.

---

## Project structure (high level)

```
app/
  ├── page.tsx          # Main page with navbar navigation
  ├── setup/page.tsx    # API key setup page
  ├── not-found.tsx     # 404 page
  ├── layout.tsx        # Root layout
  └── globals.css       # Global styles
components/
  ├── scam-shield.tsx   # Scam detection feature
  ├── jargon-simplifier.tsx  # Text simplification feature
  ├── reply-writer.tsx  # Message drafting feature
  ├── pill-pal.tsx      # Medicine label reading feature
  └── animated-section.tsx  # Animation wrapper component
lib/
  └── gemini-api.ts     # Google Gemini API integration
public/                 # Static assets (images)
```


## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file with your Google API key:
   ```
   GOOGLE_API_KEY=your_api_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3003](http://localhost:3003) in your browser

## Main Dependencies

- Next.js 14+
- React 18+
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)
- @google/generative-ai (Google Gemini API client)



## Notes

The original Streamlit app (app.py) is kept as a backup.

The UI has been optimized for seniors with clear navigation and large text.

If you encounter conflicts while rebasing, resolve them and then continue the rebase.
