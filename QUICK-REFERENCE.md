# 🚀 SOMBUY - Quick Reference

## Start Development
```bash
npm run dev
# Visit: http://localhost:3000
```

## Add shadcn/ui Components
```bash
# Popular components
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add dropdown-menu
npx shadcn@latest add toast
npx shadcn@latest add form
npx shadcn@latest add table
npx shadcn@latest add tabs
```

## Using shadcn/ui
```tsx
import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button variant="default">Click me</Button>
}
```

## Using Magic UI
```tsx
'use client'
import { ShimmerButton } from "@/components/magicui/shimmer-button"

export default function Page() {
  return (
    <ShimmerButton background="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
      Get Started
    </ShimmerButton>
  )
}
```

## Using Framer Motion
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

## Useful Commands
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Locations
- **Pages**: `app/` directory
- **shadcn/ui**: `components/ui/`
- **Magic UI**: `components/magicui/`
- **Utils**: `lib/utils.ts`
- **Styles**: `app/globals.css`

## Resources
- 📖 [SETUP.md](file:///C:/Users/THINKPAD/Downloads/my%20new%20realoproject/SOMBUY/SOMBUY/SETUP.md) - Full guide
- 🎨 [shadcn/ui](https://ui.shadcn.com) - Components
- ✨ [Magic UI](https://magicui.design) - Animations
- 📚 [Next.js](https://nextjs.org/docs) - Framework docs
