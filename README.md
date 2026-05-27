# SLY BRAIDS Website

Professional hair braiding salon website built with **Next.js 14 + TypeScript + Tailwind CSS**, deployed on **Vercel** with automatic deploys from GitHub.

---

## 🌐 Live Site

> URL will be available after first Vercel deployment — see deployment steps below.

---

## 📝 How to Update Business Information

**All editable business content is in ONE file:**

```
src/data/business.ts
```

Open that file and update:

| Field | What to change |
|-------|----------------|
| `address` | Your street, city, state, zip + Google Maps link |
| `phone` | Your phone number |
| `email` | Your contact email |
| `hours` | Days and opening/closing times |
| `services` | Names, prices, durations, descriptions |
| `gallery` | Image filenames (after adding photos to `public/gallery/`) |
| `testimonials` | Client reviews |
| `social` | Instagram, Facebook, TikTok links |
| `about.stylistName` | Your name |
| `about.yearsExperience` | Years of experience |

After editing `business.ts`, run `git push origin main` — the site will redeploy automatically.

---

## 📸 How to Add Gallery Photos

1. Add your photos to the `public/gallery/` folder
   - Use JPG or WEBP format
   - Minimum 800px wide for quality display
   - Recommended: 800×1067px (portrait 3:4 ratio)

2. Update the `gallery` array in `src/data/business.ts`:
   ```ts
   {
     id: "g10",
     src: "/gallery/your-photo.jpg",    // matches filename in public/gallery/
     alt: "Description of the style",
     style: "Box Braids",
     featured: true,  // shows on homepage preview
   }
   ```

3. Replace the `<Image>` placeholder in `src/components/GalleryGrid.tsx`:
   - Find the `{/* Replace this placeholder div... */}` comment
   - Uncomment the `<Image>` block and remove the placeholder `<div>`

---

## 🚀 Deployment Setup (One-Time)

### Step 1 — Install required tools

```powershell
# Install Node.js first from: https://nodejs.org/en/download (LTS version)
# Install Git from: https://git-scm.com/downloads/win

# After Node.js is installed:
npm install -g vercel

# Install GitHub CLI from: https://cli.github.com/
```

### Step 2 — Authenticate

```powershell
# GitHub authentication (opens browser)
gh auth login
# Choose: GitHub.com → HTTPS → Login with browser

# Vercel authentication (opens browser)
vercel login
# Choose: Continue with GitHub
```

Verify authentication:
```powershell
gh auth status    # should show your GitHub username
vercel whoami     # should show your Vercel username
```

### Step 3 — Install dependencies

```powershell
cd "C:\Users\SYLVESTRE LOKOSSI\OneDrive\Documents\sly_web"
npm install
```

### Step 4 — Run locally to verify

```powershell
npm run dev
```

Open http://localhost:3000 in your browser. Check that all pages load and the "Book Now" button opens the Trendit booking page.

### Step 5 — Initialize Git and push to GitHub

```powershell
git init
git add .
git commit -m "Initial commit: SLY BRAIDS website"

# Create GitHub repo and push
gh repo create sly-braids-website --public --source=. --remote=origin --push
```

### Step 6 — Deploy to Vercel

```powershell
# Link to Vercel project
vercel link
# Follow prompts:
# - Set up and deploy? Y
# - Link to existing project? N (create new)
# - Project name: sly-braids-website
# - Directory: . (current)

# Deploy to production
vercel --prod
```

Vercel will print your live URL, e.g.:
```
https://sly-braids-website.vercel.app
```

---

## 🔄 Automatic Deploys (After Setup)

Once GitHub and Vercel are connected (happens automatically when you use `vercel login` with GitHub), **every push to main automatically deploys**:

```powershell
# Make your changes, then:
git add .
git commit -m "Update prices and hours"
git push origin main
# → Vercel automatically deploys within ~1 minute
```

Check deployments at: https://vercel.com/dashboard

---

## 🛠 Development Commands

```powershell
npm run dev      # Start local dev server at http://localhost:3000
npm run build    # Build for production (checks for errors)
npm run start    # Run production build locally
npm run lint     # Check for code issues
```

---

## 📁 Project Structure

```
sly_web/
├── src/
│   ├── app/
│   │   ├── layout.tsx          Root layout (Navbar, Footer, fonts)
│   │   ├── page.tsx            Homepage
│   │   ├── globals.css         Global styles + Tailwind
│   │   ├── services/page.tsx   Services & pricing
│   │   ├── gallery/page.tsx    Photo gallery
│   │   ├── about/page.tsx      About the stylist
│   │   ├── contact/page.tsx    Hours, address, booking
│   │   └── book/page.tsx       Redirect → Trendit booking
│   ├── components/
│   │   ├── Navbar.tsx          Navigation bar (with mobile menu)
│   │   ├── Footer.tsx          Site footer
│   │   ├── BookButton.tsx      ⭐ Reusable "Book Now" button
│   │   ├── ServiceCard.tsx     Service card component
│   │   ├── GalleryGrid.tsx     Masonry photo grid
│   │   └── TestimonialCard.tsx Client review card
│   └── data/
│       └── business.ts         ⭐ ALL EDITABLE BUSINESS DATA
├── public/
│   └── gallery/                Add your photos here
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 🔗 Important Links

| Resource | URL |
|----------|-----|
| Booking | https://trenditapp.com/booking/Sly-Braids-A00000629 |
| Google Business | https://share.google/Q9YDsjPsMPnlhQv4W |
| Vercel Dashboard | https://vercel.com/dashboard |
| GitHub Repo | https://github.com/[your-username]/sly-braids-website |

---

## 🎨 Design System

- **Primary color:** Deep purple `#2D1B4E`
- **Accent color:** Gold `#C9A84C`
- **Background:** Warm cream `#FAF7F2`
- **Heading font:** Playfair Display (Google Fonts)
- **Body font:** Inter (Google Fonts)
