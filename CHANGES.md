# Portfolio fixes applied by PJ — 22 Dec 2026
Build verified: `npm run build` ✅  Lint verified: `npm run lint` ✅

## How to use this ZIP
1. Unzip it.
2. Copy all files/folders over your existing project folder (replace when asked). Do NOT delete your `.env` file — it is not in this ZIP.
3. In VS Code terminal:
   git add .
   git commit -m "fix: portfolio recruiter fixes, resume download, project order"
   git push
4. Wait 1–2 minutes, then hard-refresh the live site (Ctrl+Shift+R).

## What changed
- index.html: title "Sanjana Hodbe — Frontend Developer", meta description, Open Graph tags.
- Home.jsx + Home.css: Download Resume + Contact Me buttons; name animation now plays once and stays visible (before, it disappeared every 5 seconds in a loop).
- public/Sanjana_Hodbe_Resume.pdf: NEW one-page resume drafted from your portfolio/GitHub. CHECK IT: city, internship details, non-technical job dates. Edit/replace with your final version anytime, keep the same file name.
- Projects.jsx: reordered — Vehicle Service Booking, Smart Resume Builder, GitHub Profile Analyzer, Memory Match on top; stronger descriptions/features; "MORE PROJECTS COMING SOON" removed; Live Demo button code added.
- Skills.jsx: About rewritten (explains BCA 2024 → non-technical role → frontend), duplicate SQLite note removed, About anchor added.
- Navbar.jsx: About link added to bottom dock.
- Education.jsx: section number fixed 03 → 04.
- Footer.css: bottom padding so the dock never covers the footer.
- Contact.jsx/Footer.jsx: LinkedIn links open in new tab safely; full name in copyright.

## Still needs YOU
1. Live demo links: deploy Vehicle Service Booking, Resume Builder and GitHub Profile Analyzer on Vercel, then paste each URL into the `live: ""` field in src/components/Projects.jsx (marked TODO). The Live Demo button appears automatically.
2. Contact form: it uses EmailJS env variables (VITE_EMAILJS_*). Make sure the same variables exist in Vercel → Project → Settings → Environment Variables, then send yourself a test message from the live site.
3. IMPORTANT — stale deployment: your live site showed older content than this repo (old title, old hero text, broken email). After pushing, check Vercel → Deployments that the latest commit actually deployed to Production. If it did not, click Redeploy, and check Settings → Git that Production Branch is `main`.
4. Sketch Art Studio still has no screenshot (placeholder). Add one image and set `image:` for that project.
