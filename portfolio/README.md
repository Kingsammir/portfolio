# Oyalana Samuel — Portfolio

A live portfolio that auto-fetches from GitHub, Notion, and Medium on every visit.

## Project Structure

```
portfolio/
├── api/
│   ├── github.js      # Fetches GitHub repos
│   ├── notion.js      # Fetches Notion pages
│   └── medium.js      # Fetches Medium articles via RSS
├── public/
│   └── index.html     # Main portfolio page
├── vercel.json        # Vercel configuration
└── README.md
```

## Deploy to Vercel (Step-by-Step)

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Get Your Notion Integration Token
1. Go to https://www.notion.so/my-integrations
2. Click "New integration"
3. Name it "Portfolio" and click Submit
4. Copy the "Internal Integration Token" (starts with `secret_`)
5. Go to each Notion page you want to show → click "..." → "Add connections" → select your integration

### 3. Deploy
```bash
cd portfolio
vercel
```
Follow the prompts — choose "No" for existing project, accept defaults.

### 4. Add the Notion Secret
After deploying, run:
```bash
vercel env add NOTION_TOKEN
```
Paste your Notion token when prompted. Select all environments (Production, Preview, Development).

Then redeploy:
```bash
vercel --prod
```

### 5. Done!
Your portfolio is live. Every page visit will auto-fetch:
- ✅ GitHub repos — live from GitHub API
- ✅ Notion pages — live from Notion API (requires token)
- ✅ Medium articles — live from Medium RSS feed

## Auto-Update Behaviour
| Source  | Updates when...                  |
|---------|----------------------------------|
| GitHub  | You push a new repo              |
| Notion  | You create/edit a page           |
| Medium  | You publish a new article        |

No manual rebuilds needed. Content is cached for 5 minutes (GitHub/Medium) and 1 minute (Notion) via Vercel's edge cache.
