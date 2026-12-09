# Rashmi – Bio site (Next.js + TypeScript)

Edit your content in `data/profile.ts`, then:

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Push to GitHub
```bash
git init && git add . && git commit -m "Initial bio site"
git branch -M main
git remote add origin https://github.com/<your-username>/rashmi-bio.git
git push -u origin main
```

## Deploy
- **Vercel (easiest):** import the GitHub repo at vercel.com/new. Next.js is detected automatically.
- **Your own server:** `npm run build`, then run `npm start` behind nginx or pm2 (Node 18.18+).
