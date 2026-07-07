# Somtochukwu Igwegbe — Portfolio Site

A static site: `index.html`, `style.css`, `script.js`, plus your `headshot.jpg` and `Somtochukwu_Igwegbe_CV.pdf`. No build step, no framework — deploys to Vercel as-is.

## What's already filled in

- Real photo (cropped from your uploaded headshot)
- Real contact links: email, LinkedIn, X, GitHub, YouTube, TikTok, Substack, Discord tag
- Real experience dates, pulled from your latest CV
- Real writing links: your Medium research paper, and your Substack profile (see note below)
- A "Video & Teaching" grid linking all 10 of your YouTube videos, plus a link to your @qumagnates channel
- A "Download CV" button in the hero, linking directly to your CV PDF
- Quantum Insider article intentionally **left out**, since you said it isn't published yet — easy to add back in once it's live (just ask)

## One thing worth doing yourself

Substack doesn't make it easy to look up direct post URLs from outside your account, so **"The Entanglement Economy"** and **"The Illusion of Reality"** currently link to your general profile (`substack.com/@iamspi`) rather than the exact post. To point them at the exact articles:
1. Open each post on Substack and copy its URL from the address bar.
2. In `index.html`, find the two `writing-card` blocks for those titles and swap the `href="https://substack.com/@iamspi"` for the direct post URL.

## Deploy to Vercel

### Option A: GitHub + Vercel dashboard (recommended)
1. Create a free GitHub account if needed: https://github.com/signup
2. Create a new repository (e.g. `portfolio`) and upload all files in this folder (drag-and-drop works fine in GitHub's web UI — including `headshot.jpg` and the CV PDF).
3. Go to https://vercel.com → sign up with **"Continue with GitHub"**.
4. **Add New… → Project**, pick your repo, click **Deploy**. No configuration needed.
5. You'll get a live URL like `somtochukwu-portfolio.vercel.app` in under a minute. Future pushes to GitHub redeploy automatically.

### Option B: Vercel CLI (no GitHub needed)
1. Install Node.js if you don't have it: https://nodejs.org
2. From this folder, run:
   ```
   npm install -g vercel
   vercel login
   vercel
   ```
3. Accept the defaults. You'll get a live URL immediately. Run `vercel --prod` again anytime you update files.

## Custom domain (optional)

Buy a domain from any registrar, then in the Vercel dashboard go to your project → **Settings → Domains** → add it. Vercel will give you DNS records to add at your registrar.

## Still worth deciding

- [ ] Whether to add "Additional Experience" (Lambda Protocol, BasedPad, BlockMagnates) as its own section — currently left off to keep the page tight
- [ ] Whether/when to add the Quantum Insider piece once it's published
- [ ] A preferred domain name, if you want something other than `*.vercel.app`
- [ ] Whether you want captions under each YouTube thumbnail (currently just thumbnails + links — I don't have each video's title/topic, so I left them uncaptioned rather than guess)
