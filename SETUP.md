# SOMBUY - Setup Guide

This project is built with **Next.js 16**, **shadcn/ui**, and **Magic UI**.

## ✅ Installed Technologies

### Core Framework
- **Next.js 16.1.4** - React framework with App Router
- **React 19.2.3** - Latest React version
- **TypeScript 5** - Type-safe JavaScript

### Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **PostCSS** - CSS processor
- **clsx** & **tailwind-merge** - Utility for combining Tailwind classes

### UI Libraries
- **shadcn/ui** - Beautifully designed components built with Radix UI and Tailwind CSS
  - Pre-installed with Gray color scheme
  - Components are in `components/ui` directory
- **Magic UI Components** - Animated and interactive UI components
  - Dependencies installed: `framer-motion`, `clsx`, `tailwind-merge`
  - Components can be copied from [magicui.design](https://magicui.design)

### Animation
- **Framer Motion 12** - Production-ready motion library for React

### Icons
- **Lucide React** - Beautiful & consistent icon toolkit

### Utilities
- **class-variance-authority** - For creating variant-based component APIs
- **tw-animate-css** - Additional Tailwind animations

## 🚀 Getting Started

### Run Development Server
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) to see your app.

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## 📦 Adding shadcn/ui Components

To add shadcn/ui components:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
# ... and so on
```

Available components: button, card, input, select, dialog, dropdown-menu, toast, and many more!

## ✨ Adding Magic UI Components

Magic UI components are copy-paste components. Visit [magicui.design](https://magicui.design) and:

1. Browse the component library
2. Click on any component you like
3. Copy the code
4. Paste it into your `components/magicui` directory

Popular Magic UI components:
- **Animated Beam** - Animated connection lines
- **Marquee** - Scrolling content
- **Meteors** - Falling star effect
- **Sparkles** - Particle effects
- **Shimmer Button** - Animated button with shimmer effect
- **Border Beam** - Animated border effects

## 📁 Project Structure

```
SOMBUY/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with CSS variables
├── components/
│   └── ui/                # shadcn/ui components
├── lib/
│   └── utils.ts           # Utility functions (cn helper)
├── public/                # Static assets
├── components.json        # shadcn/ui configuration
├── tailwind.config.ts     # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 Using Components

### shadcn/ui Example
```tsx
import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button variant="default">Click me</Button>
}
```

### Magic UI Example (after copying component)
```tsx
import { ShimmerButton } from "@/components/magicui/shimmer-button"

export default function Page() {
  return <ShimmerButton>Get Started</ShimmerButton>
}
```

### Framer Motion Example
```tsx
'use client'
import { motion } from "framer-motion"

export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      Animated Content
    </motion.div>
  )
}
```

## 🎨 Theming

The project uses CSS variables for theming. You can customize colors in `app/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  /* ... more variables */
}
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Magic UI Components](https://magicui.design)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion)

## 🔥 Next Steps

1. Start the development server: `npm run dev`
2. Edit `app/page.tsx` to build your app
3. Add components as needed using `npx shadcn@latest add [component]`
4. Copy Magic UI components from their website
5. Build amazing UIs! 🚀

---

**Happy coding!** 🎉
