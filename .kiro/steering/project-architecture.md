# Photo Site — Project Architecture (Parth Damor Photography Portfolio)

## Tech Stack
- **Pure Vanilla**: HTML + CSS + JavaScript (zero frameworks, zero build tools)
- **Icons**: Lucide Icons (CDN) + FontAwesome (CDN, brand icons only)
- **Fonts**: Google Fonts — Cinzel, Syne, Plus Jakarta Sans, Space Grotesk
- **Hosting**: GitHub Pages → `https://parthdamor12.github.io/parthdamor/`
- **Storage**: `localStorage` only (for API key)

---

## File Map — Kya File Kya Karta Hai

### `projects-data.js` ← SINGLE SOURCE OF TRUTH
- **Sabse important file.** Naya project/room add karna ho to YAHI FILE update hoti hai.
- 4 exported globals (window pe):
  - `photographyData[]` — 8 projects/rooms ka full data (title, images, story, technique, gallery[])
  - `clientReviews[]` — 3 Google review cards
  - `learningExperiments[]` — 3 "FRAME //" experiment entries
  - `aiMentorPresets{}` — 4 camera scenario cards + 3 technical guides
- Dono pages (`index.html` aur `project.html`) is file ka data use karte hain.

### `index.html` ← Main Portfolio Page (Single Page)
- Sections (upar se neeche):
  1. `#hero` — landing section
  2. `#gallery` — editorial asymmetric photo grid (filter buttons ke saath)
  3. `#about` — Parth ki bio
  4. `#experience` — The Binge Town section
  5. `#reviews` — client testimonials
  6. `#learning` — "The Learning Frame" experiments
  7. `#mentor` — "Aperture AI" camera mentor tool
  8. `#contact` — booking form (WhatsApp pe submit hota hai)
- `script.js` aur `projects-data.js` dono load karta hai.

### `script.js` ← index.html ka JS Engine
- Yeh file sirf `index.html` ke saath use hoti hai.
- Kya handle karta hai:
  - Custom cursor animation
  - Sticky header + scroll progress bar
  - Mobile drawer navigation
  - Gallery grid render karta hai `photographyData` se
  - Lightbox modal open/close
  - Reviews render karta hai `clientReviews` se
  - Learning Frame render karta hai `learningExperiments` se
  - AI Mentor scenarios render karta hai `aiMentorPresets` se
  - API key modal (localStorage)
  - Booking intent chips (contact form pre-fill)
  - Contact form → WhatsApp link

### `project.html` ← Detail/Case Study Page
- URL format: `project.html?id=binge-town-noir` (ID URL param se aata hai)
- `projects-data.js` ka data use karta hai.
- `project-detail.js` populate karta hai:
  - Hero image, title, category badge, date
  - Story / Technique / Takeaway cards
  - Specs sidebar (venue, gear, lighting, role)
  - Series gallery grid (us project ke `gallery[]` array ke photos)

### `project-detail.js` ← project.html ka JS Engine
- Sirf `project.html` ke saath use hota hai.
- URL se `?id=` read karta hai → `photographyData` mein find karta hai
- DOM populate karta hai, WhatsApp CTA link banata hai

### `style.css` ← Sab CSS Ek File Mein
- CSS variables `:root` mein hain (colors, fonts, spacing)
- Index aur project.html dono ke styles ek saath isi file mein hain
- Project.html ka additional CSS directly `project.html` ke `<style>` tag mein bhi hai

### `assets/` ← Sab Local Images
- Yahan sirf local images hain
- Format: `binge_town_cover.jpg`, `noir_room.png`, `ruby_room.png`, etc.
- Naya project add karne pe image yahan dalni hogi

### `robots.txt` + `sitemap.xml` ← SEO Files
- Google indexing ke liye
- Naya page add karo to `sitemap.xml` update karo

---

## Data Flow (Samajhne ke Liye)

```
projects-data.js
      |
      |── window.photographyData[]
      |         |── script.js      → index.html gallery grid + lightbox
      |         └── project-detail.js → project.html full detail page
      |
      |── window.clientReviews[]   → script.js → index.html #reviews
      |── window.learningExperiments[] → script.js → index.html #learning
      └── window.aiMentorPresets{} → script.js → index.html #mentor
```

---

## Common Update Tasks

| Kya Karna Hai | Kahan Edit Karo |
|---|---|
| Naya room/project add karna | `projects-data.js` → `photographyData[]` array |
| Review add/edit karna | `projects-data.js` → `clientReviews[]` array |
| Learning experiment update | `projects-data.js` → `learningExperiments[]` array |
| Camera mentor scenario badlna | `projects-data.js` → `aiMentorPresets.scenarios[]` |
| Index page ka layout/style | `style.css` + `index.html` |
| Project detail page ka layout | `style.css` + `project.html` (inline `<style>`) |
| Index page ka behavior/JS | `script.js` |
| Project detail page ka behavior/JS | `project-detail.js` |
| Naya image add karna | `assets/` folder |
| SEO/sitemap | `robots.txt`, `sitemap.xml` |

---

## Important Notes
- `script.js` aur `project-detail.js` DONO mein `refreshIcons()` duplicate hai — custom cursor code bhi duplicate hai. Agar kabhi shared utility chahiye to ek alag `utils.js` banana padega.
- Contact form directly WhatsApp pe redirect karta hai (`wa.me/919428528001`), koi backend nahi hai.
- `window.projectsData` ek compatibility alias hai `projects-data.js` ke end mein — `photographyData` ko map karke banaya gaya hai.
