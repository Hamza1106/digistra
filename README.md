# DIGISTRA — Video Testimonials Website

## Run locally
```
npm install
npm run dev
```
Open http://localhost:5173

## Adding videos
1. Put your .mp4 files in `public/videos/` (e.g. `client1.mp4`)
2. Open `src/data.js` and fill in each client's name, quote, result and `video: '/videos/client1.mp4'`
3. Optional thumbnail: `poster: '/videos/client1.jpg'`
4. Update your WhatsApp number and email in `contact` in the same file

The first testimonial is shown as the large featured card; the rest go in the grid. Works with 3 or 4.

## Team photos
Put photos in `public/team/` (e.g. `fahad.jpg`) and set `photo: '/team/fahad.jpg'` for each member in `src/data.js`. Square images look best.

## Deploy
Run `npm run build` and upload the `dist/` folder to Vercel or Netlify.
