# Assignment Widgets (Next.js + Tailwind)

This is a ready-to-run starter project for the assignment. It reproduces a dark-themed layout with:
- Left half empty on desktop (>=768px)
- Right column with two widgets: Profile (tabs) and Gallery (Add Image)
- Accessible tabs and a working Add Image button that previews images (saved in localStorage)

## Live deployment
I cannot deploy from here. To publish:
1. Push this repo to GitHub.
2. Import the repo to Vercel (https://vercel.com) and deploy.

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Notes
- Images added with "Add Image" use `URL.createObjectURL` for preview and metadata saved in `localStorage`.
- Figma values (padding, radius, shadow) are in `styles/globals.css` variables.
- Edit `components/TabsWidget.jsx` to change About text (currently uses your data).

