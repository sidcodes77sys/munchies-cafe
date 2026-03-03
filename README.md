# Munchies Café ☕

A beautiful, aesthetic single-page website for Munchies Café — where every sip tells a story.

## ✨ Features

- **Loading Screen** — Elegant shimmer animation with café logo, auto-dismisses after 1.5s
- **Fixed Navbar** — Transparent on top, transitions to solid espresso on scroll; hamburger menu on mobile
- **Hero Section** — Full-screen parallax background, animated headline, floating café icons, CTA buttons, bouncing scroll indicator
- **About Section** — Split image/text layout with scroll-triggered reveal animations; counter-animated stats (15+ years, 50,000+ cups, 200+ items, 4.9 rating)
- **Menu Section** — 18 items across 4 category tabs (Coffee, Pastries, Sandwiches, Smoothies); glassmorphism cards with hover lift & image zoom
- **Gallery Section** — CSS grid layout of 6 café photos with hover overlay effects and scroll-triggered entrance animations
- **Testimonials** — Auto-rotating carousel (every 5s) with manual prev/next and dot navigation
- **Contact Section** — Floating-label form with success feedback, location info, hours, and social links
- **Footer** — Newsletter signup, social links, back-to-top button

## 🎨 Design System

- **Colors:** Warm browns, creamy whites, rich golds, deep espresso (CSS custom properties)
- **Fonts:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) (headings) + [Poppins](https://fonts.google.com/specimen/Poppins) (body) via Google Fonts
- **Icons:** Font Awesome 6.4
- **Images:** Unsplash (loaded lazily)
- **Effects:** Glassmorphism cards, gradient text, parallax hero, staggered scroll reveals

## 🛠️ Tech Stack

- Pure **HTML5, CSS3, and vanilla JavaScript** — no frameworks or build tools required
- CSS custom properties for consistent theming
- Intersection Observer API for scroll animations
- GPU-accelerated animations using `transform` and `opacity`
- Fully responsive (mobile-first, breakpoints at 1024px, 768px, 480px)

## 📁 File Structure

```
munchies-cafe/
├── index.html          # Main HTML — all 9 sections
├── css/
│   ├── style.css       # Responsive layout, components, color variables
│   └── animations.css  # @keyframes, utility classes, reveal animations
├── js/
│   └── main.js         # All interactivity (navbar, carousel, counters, etc.)
└── README.md
```

## 🚀 Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/sidcodes77sys/munchies-cafe.git
   cd munchies-cafe
   ```
2. Open `index.html` in any modern browser — no build step needed.
3. Or serve it locally:
   ```bash
   python3 -m http.server 8080
   # then visit http://localhost:8080
   ```

## 📜 License

© 2024 Munchies Café. All rights reserved.