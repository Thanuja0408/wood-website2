# Heritage Woodcraft - Custom Woodwork & Architectural Carpentry Full-Stack Website

A complete, production-ready, mobile-responsive web platform built for a custom woodwork and carpentry business specializing in solid wood **Doors, Windows, Door Frames (උළුවහු), Beds, and Bespoke Furniture**.

---

## 🌟 New: Real-Time 3D Timber Studio & Smooth Animations

This project now features rich real-time 3D elements and tactile animations:
1. **Interactive 3D Timber Studio (Three.js WebGL)**:
   - **360° Free Orbit & Zoom**: Click and drag to spin doors, windows, frames, beds, and tables in full 3D studio lighting.
   - **Live Morphing Geometry**: Changing width, height, or thickness dynamically scales and morphs the 3D model in real time!
   - **Procedural Hardwood Textures**: Real-time grain lines, annual growth rings, and normal bump mapping for **Ceylon Teak**, **Ceylon Nadun**, **Ceylon Jak (කොස්)**, **Mahogany**, and **Rain Tree Mara**.
   - **Interactive 3D Pivot Door Animation**: Click **"Swing Door"** to smoothly animate the pivot door swinging open on 3D brass pivot hinges.
   - **Auto-Spin 360°**: Smooth showroom turntable rotation mode.
2. **3D Card Perspective Tilt**:
   - Interactive perspective tilt on mouse hover with specular light reflections across product cards, category highlights, and testimonials.
3. **Draggable 3D Split-Screen Comparison Slider**:
   - In the Portfolio section, drag the central wooden handle to seamlessly compare raw workshop joinery on the left with finished luxury on-site installation on the right.
4. **Ambient 3D Floating Particles**:
   - Gentle golden timber motes and wood dust drifting through the hero section with depth physics.
5. **Smooth Scroll-Triggered Reveal & Animated Number Counters**:
   - Elements smoothly glide up with cubic-bezier easing as you scroll.
   - Live counter animations (45+ Years, 2,800+ Doors & Beds, 100% Solid Hardwood).

---

## 🗂️ Project Architecture & Folder Structure

```text
wood2/
├── index.html                   # Zero-dependency, standalone production client (instant browser preview)
├── app.js                       # 3D WebGL studio engine, multilingual logic & admin state
├── README.md                    # Setup, configuration, and deployment documentation
│
├── frontend/                    # Modern React 18 + Vite + Tailwind CSS SPA
│   ├── public/
│   ├── src/
│   │   ├── components/          # Reusable UI widgets
│   │   │   ├── Navbar.jsx       # Sticky header, multilingual picker, drawer
│   │   │   ├── Footer.jsx       # Quick links, opening hours, contact details
│   │   │   ├── FloatingWhatsApp.jsx # 1-click floating WhatsApp chat
│   │   │   ├── ProductCard.jsx  # Card with 3D tilt hover, tags, starting price
│   │   │   └── QuoteModal.jsx   # Live size customizer, wood selector & WhatsApp quote
│   │   ├── context/
│   │   │   ├── LanguageContext.jsx # EN, SI (සිංහල), TA (தமிழ்) state
│   │   │   ├── ProductContext.jsx  # Products catalog, filters & live toast alerts
│   │   │   └── AdminContext.jsx    # Auth session, quote requests & custom inquiries
│   │   ├── data/
│   │   │   ├── translations.js  # Multilingual dictionaries
│   │   │   └── woodData.js      # Ceylon Teak, Nadun, Jak, Mahogany, Mara seed data
│   │   ├── pages/               # 9 Core Pages
│   │   │   ├── Home.jsx         # Hero with 3D particles, categories, 5-step process, featured
│   │   │   ├── Products.jsx     # Category pills, wood dropdown, search & sort
│   │   │   ├── ProductDetail.jsx# High-res gallery, timber specs, live dimension customizer
│   │   │   ├── CustomDesignRequest.jsx # Blueprint & photo upload with preview
│   │   │   ├── Materials.jsx    # Janka hardness, durability & termite resistance
│   │   │   ├── Portfolio.jsx    # Interactive draggable split Before/After comparison
│   │   │   ├── About.jsx        # Story, workshop photos, animated counters
│   │   │   ├── Contact.jsx      # Form validation, working hours, embedded Google Map
│   │   │   └── AdminDashboard.jsx # Password protected portal (Quotes, Custom Inquiries, Catalog)
│   │   ├── services/
│   │   │   └── api.js           # REST API client with local offline fallback
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css            # Tailwind directives, 3D tilt & custom scrollbars
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vercel.json              # Vercel SPA routing rewrite
│   └── .env.example
│
└── backend/                     # Node.js + Express + Multer + MongoDB REST API
    ├── controllers/
    │   ├── productController.js # Product CRUD & filtering
    │   ├── quoteController.js   # Quote submissions & status updates
    │   ├── customRequestController.js # Bespoke design uploads
    │   └── authController.js    # JWT admin authentication
    ├── models/
    │   ├── Product.js
    │   ├── QuoteRequest.js
    │   └── CustomDesignRequest.js
    ├── routes/
    │   ├── productRoutes.js
    │   ├── quoteRoutes.js
    │   ├── customRequestRoutes.js
    │   └── authRoutes.js
    ├── middleware/
    │   ├── authMiddleware.js    # JWT & password verification
    │   └── uploadMiddleware.js  # Multer 10MB image upload handler
    ├── services/
    │   └── emailService.js      # Nodemailer owner email notification
    ├── data/
    │   ├── seedProducts.js      # 35+ products (Doors, Windows, Frames, Beds, Other)
    │   └── seedRunner.js        # Database seeder script
    ├── uploads/                 # Storage for customer design sketches
    ├── server.js                # Express app entry point
    ├── package.json
    ├── .env.example             # SMTP, MongoDB, and JWT configuration
    ├── Dockerfile               # Container build configuration
    └── render.yaml              # Render blueprint deployment
```

---

## ⚡ Quick Start: 2 Ways to Run

### Option 1: Instant Browser Run (Zero Installation)
If Node.js is not yet installed on your computer:
1. Open the `wood2` folder on your computer.
2. Double-click **`index.html`** in Windows Explorer.
3. It opens immediately in Google Chrome, Edge, Firefox, or Safari with:
   - Real-time Three.js 3D Studio Configurator with live dimension morphing
   - English, Sinhala (සිංහල), and Tamil (தமிழ்) switcher
   - 3D perspective card tilts on hover
   - Draggable split-screen Before/After comparison sliders
   - 35+ real products across 5 categories
   - Customer blueprint image uploads
   - Full password-protected Admin Dashboard (password: `admin123`)

---

### Option 2: Full-Stack React + Node.js Environment

#### 1. Backend Setup
```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# (Optional) Seed 35 sample products into MongoDB:
npm run seed

# Start API server (runs on port 5000):
npm run dev
```

#### 2. Frontend Setup
```bash
cd ../frontend
npm install

# Start Vite React dev server (runs on port 5173):
npm run dev
```

---

## 🎨 Design System & Visuals
- **Color Palette:**
  - Wood Browns: `#FAF6F0` (wood-50), `#D2BA9C` (wood-300), `#4D341B` (wood-800), `#322010` (wood-900)
  - Amber Accent: `#C87D32`
  - Emerald Green: `#2A3B2F`
  - Gold Accent: `#D4AF37`
- **Typography:**
  - Headings: `Cormorant Garamond` (Classic serif)
  - Body & UI: `Plus Jakarta Sans` (Clean, modern sans-serif)

---

## 🔐 Admin Dashboard Credentials
- **URL Route:** `#admin` (or click *Admin Portal* in the footer)
- **Default Password:** `admin123` or `woodcraft2026!`
- **Capabilities:**
  - View incoming quote requests with full millimeter dimensions and hardwood choice
  - Change status badge: `New`, `In Progress`, `Completed`, `Cancelled`
  - View customer reference sketches and custom architectural requests
  - Add, edit, or delete items from the online catalog

---

## 🚀 Cloud Deployment Guide

### Frontend Deployment (Vercel / Netlify)
1. Push your repository to GitHub.
2. In **Vercel**:
   - Import repository and set **Root Directory** to `frontend`.
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
3. Click **Deploy**. The included `vercel.json` ensures client-side routing works seamlessly.

### Backend Deployment (Render / Railway)
1. In **Render**:
   - Create a **Web Service** connected to your repository.
   - Set **Root Directory** to `backend`.
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Add Environment Variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `ADMIN_PASSWORD`: Your chosen secure master password
     - `JWT_SECRET`: A long random secret string
     - `SMTP_USER` & `SMTP_PASS`: For automatic email notifications to owner
2. Click **Deploy**. Your REST API and `/uploads` static file route will be live!
