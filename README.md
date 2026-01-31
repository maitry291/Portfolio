# Maitry Makwana — Portfolio

A modern, sophisticated portfolio website built with Next.js, featuring Korean minimal dark aesthetics, advanced animations, and interactive UI elements.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-FF0055?style=flat-square&logo=framer)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles, CSS variables, custom utilities
│   │   ├── layout.tsx       # Root layout with metadata & fonts
│   │   └── page.tsx         # Main page composing all sections
│   │
│   └── components/
│       ├── Hero.tsx         # Landing section with animated intro
│       ├── About.tsx        # Personal story & background
│       ├── Skills.tsx       # Technical skills with progress bars
│       ├── Projects.tsx     # Project showcase with 3D cards
│       ├── Experience.tsx   # Work experience timeline
│       ├── Contact.tsx      # Contact form & social links
│       ├── Footer.tsx       # Site footer
│       │
│       └── ui/              # Reusable UI components
│           ├── SmoothScroll.tsx      # Lenis smooth scrolling wrapper
│           ├── AnimatedBackground.tsx # Floating gradient orbs
│           ├── MagneticButton.tsx    # Magnetic hover effect buttons
│           ├── TiltCard.tsx          # 3D perspective tilt cards
│           ├── TextReveal.tsx        # Scroll-triggered text reveal
│           ├── Marquee.tsx           # Infinite scrolling text
│           ├── CursorGlow.tsx        # Custom cursor glow effect
│           ├── RevealOnScroll.tsx    # Scroll-triggered animations
│           └── Parallax.tsx          # Parallax scrolling effect
│
├── public/                   # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 🎨 Design System

### Color Palette

The portfolio uses a **Korean Minimal Dark** theme with subtle accents:

| Variable             | Value     | Usage                           |
| -------------------- | --------- | ------------------------------- |
| `--background`       | `#0a0a0a` | Main background                 |
| `--foreground`       | `#ededed` | Primary text                    |
| `--accent`           | `#3b82f6` | Blue accent (links, highlights) |
| `--accent-secondary` | `#8b5cf6` | Purple accent (gradients)       |
| `--muted`            | `#a1a1aa` | Secondary text                  |
| `--card`             | `#141414` | Card backgrounds                |
| `--border`           | `#262626` | Subtle borders                  |

### Typography

- **Font Family**: Geist Sans (primary), Geist Mono (code)
- **Heading Scale**: Responsive sizes using `clamp()`
- **Body Text**: 16px base with 1.6 line-height

### Custom CSS Utilities

```css
/* Gradient text */
.gradient-text { ... }

/* Glowing card effect */
.card-glow { ... }

/* Noise texture overlay */
.noise-overlay { ... }
```

---

## 🧩 Components Guide

### Section Components

#### `Hero.tsx`

The landing section featuring:

- Character-by-character name animation
- Typing effect for role description
- Floating decorative shapes with parallax
- Magnetic CTA buttons
- Status badge (availability indicator)
- Tech stack preview icons

#### `About.tsx`

Personal story section with:

- Story cards revealing background
- 3D tilt effect on hover
- Code snippet decoration
- Philosophy quote

#### `Skills.tsx`

Technical skills showcase:

- Interactive category tabs (Frontend, Backend, Tools)
- Animated progress bars
- Stats counter (years, projects, companies)
- Background marquee text

#### `Projects.tsx`

Project portfolio with:

- 3D tilt cards with glow effect
- Featured project highlight
- Tech stack badges
- Live demo & GitHub links
- Project metrics display

#### `Experience.tsx`

Work history timeline:

- Vertical timeline design
- Company logos
- Role & duration info
- Key achievements

#### `Contact.tsx`

Contact section with:

- Social links (GitHub, LinkedIn, Email)
- Availability status
- Location info

---

### UI Components

#### `SmoothScroll`

Wraps the entire app with Lenis for butter-smooth scrolling.

```tsx
<SmoothScroll>{children}</SmoothScroll>
```

#### `MagneticButton`

Button that magnetically follows cursor on hover.

```tsx
<MagneticButton strength={0.3}>
  <button>Hover me</button>
</MagneticButton>
```

**Props:**

- `children`: ReactNode
- `strength`: number (0-1, magnetic pull intensity)

#### `TiltCard`

3D perspective tilt effect on hover.

```tsx
<TiltCard maxTilt={15}>
  <div>Card content</div>
</TiltCard>
```

**Props:**

- `children`: ReactNode
- `maxTilt`: number (maximum tilt angle in degrees)

#### `TextReveal`

Text that reveals on scroll.

```tsx
<TextReveal>This text will animate in</TextReveal>
```

#### `Marquee`

Infinite horizontal scrolling text.

```tsx
<Marquee speed={50} direction="left">
  <span>Scrolling text</span>
</Marquee>
```

#### `AnimatedBackground`

Floating gradient orbs in the background.

```tsx
<AnimatedBackground />
```

#### `RevealOnScroll`

Wrapper for scroll-triggered reveal animations.

```tsx
<RevealOnScroll direction="up" delay={0.2}>
  <div>Content to reveal</div>
</RevealOnScroll>
```

---

## ✏️ Customization Guide

### Updating Personal Information

1. **Name & Title**: Edit `Hero.tsx`

   ```tsx
   const name = "Your Name";
   const roles = ["Your", "Roles", "Here"];
   ```

2. **About Content**: Edit `About.tsx`
   - Update story cards content
   - Modify education & background info

3. **Skills**: Edit `Skills.tsx`
   - Modify `skillCategories` object
   - Update skill names and percentages

4. **Projects**: Edit `Projects.tsx`
   - Update `projects` array with your projects
   - Add images to `/public/projects/`

5. **Experience**: Edit `Experience.tsx`
   - Update `experiences` array
   - Add company logos to `/public/`

6. **Contact Links**: Edit `Contact.tsx`
   - Update social media URLs
   - Modify email address

### Changing Colors

Edit CSS variables in `globals.css`:

```css
:root {
  --accent: #your-color;
  --accent-secondary: #your-secondary-color;
}
```

### Adding New Sections

1. Create component in `/src/components/NewSection.tsx`
2. Import in `page.tsx`
3. Add to the component tree

---

## 🎬 Animation Reference

### Framer Motion Variants Used

```tsx
// Fade up animation
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Stagger children
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Scale on hover
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

### Scroll Animations

Using `useScroll` and `useTransform`:

```tsx
const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
```

---

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

```bash
# Build static export
npm run build

# Output in .next folder
# Can be deployed to any static host
```

---

## 📚 Tech Stack

| Technology                                 | Purpose                         |
| ------------------------------------------ | ------------------------------- |
| [Next.js 16](https://nextjs.org)           | React framework with App Router |
| [TypeScript](https://typescriptlang.org)   | Type safety                     |
| [Tailwind CSS 4](https://tailwindcss.com)  | Utility-first styling           |
| [Framer Motion](https://framer.com/motion) | Animations & gestures           |
| [Lenis](https://lenis.studiofreight.com)   | Smooth scrolling                |
| [Geist Font](https://vercel.com/font)      | Typography                      |

---

## 🐛 Troubleshooting

### Common Issues

**Hydration Mismatch**
If you see hydration errors, ensure components using `window` or `document` are wrapped with `useEffect` or marked as client components.

**Animation Performance**

- Use `will-change` sparingly
- Prefer `transform` and `opacity` for animations
- Use `useReducedMotion()` for accessibility

**Build Errors**

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

---

## 📄 License

MIT License — feel free to use this as a template for your own portfolio.

---

<p align="center">
  Built with 💜 by Maitry Makwana
</p>
