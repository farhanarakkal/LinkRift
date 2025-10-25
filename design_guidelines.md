# LinkRift Design Guidelines

## Design Approach
**Selected Approach:** Custom design system inspired by modern dashboard applications (Linear, Notion) with the user's specified color palette and card-based aesthetic.

**Core Principle:** Clean, minimal interface prioritizing content visibility and efficient link management. The design balances visual appeal with functional utility for a personal dashboard experience.

## Color System

### Primary Palette
- **Jet (#24221B):** Primary text, navigation backgrounds, dark UI elements
- **Silver (#E4DFD8):** Backgrounds, card surfaces, secondary UI elements
- **Mustard (#F2D04E):** Primary actions, CTAs, accents, category highlights

### Extended Palette
- **Jet variants:** rgba(36, 34, 27, 0.9) for overlays, rgba(36, 34, 27, 0.1) for borders
- **Silver variants:** #F9F7F5 for page backgrounds, #D4CFC8 for hover states
- **Mustard variants:** #E6C245 for hover, #FFF9E6 for subtle highlights

## Typography

### Font Stack
- **Primary:** Inter or 'Segoe UI' for clean, modern readability
- **Fallback:** system-ui, -apple-system, sans-serif

### Hierarchy
- **Page Titles:** 32px, 600 weight, Jet
- **Section Headers:** 24px, 600 weight, Jet
- **Card Titles:** 18px, 500 weight, Jet
- **Body Text:** 15px, 400 weight, Jet with 70% opacity
- **Small Text/Labels:** 13px, 400 weight, Jet with 60% opacity
- **Buttons:** 15px, 500 weight

## Layout System

### Spacing Scale
Tailwind units: **2, 3, 4, 6, 8, 12, 16, 24** (e.g., p-4, gap-6, mt-8)

### Container Strategy
- **Dashboard:** max-w-7xl with px-6 py-8
- **Auth Pages:** max-w-md centered
- **Admin Panel:** max-w-4xl

### Grid System
- **Link Cards:** grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4, gap-6
- **Responsive:** Single column mobile, 2-3 columns tablet, 3-4 columns desktop

## Component Library

### Navigation
**Top Navigation Bar:**
- Height: h-16, fixed position
- Background: Jet with slight transparency (backdrop-blur)
- Logo on left, user menu on right
- Search bar centered (desktop) or collapsible (mobile)
- Links: Silver text with Mustard underline on active

### Link Cards
**Card Structure:**
- Background: Silver with subtle shadow
- Border radius: rounded-xl (12px)
- Padding: p-4
- Aspect ratio: Image area 16:9
- Hover: Lift effect (shadow-lg transition, translate-y-[-2px])

**Card Elements:**
- **Image Container:** Rounded-lg, w-full, object-cover, h-48
- **Title:** mt-3, text-lg, font-medium, Jet, line-clamp-2
- **Description:** mt-2, text-sm, Jet 70% opacity, line-clamp-2
- **Category Badge:** mt-3, inline-flex, px-3 py-1, rounded-full, Mustard background, Jet text, text-xs
- **Open Link Button:** mt-4, w-full, Mustard background, Jet text, rounded-lg, py-2.5, hover state with darker Mustard

### Search & Filter Bar
- Container: bg-Silver, rounded-xl, p-4, mb-8, flex gap-4
- Search Input: flex-1, bg-white, border Silver variant, rounded-lg, px-4 py-2.5, focus ring Mustard
- Category Pills: Horizontal scroll, gap-2, each pill rounded-full, px-4 py-2, bg-white, border, active state with Mustard border and bg

### Admin Panel

**Add/Edit Form:**
- Background: Silver card with rounded-xl, p-8, shadow-md
- Form fields vertical stack with gap-6
- Input fields: w-full, bg-white, border Silver variant, rounded-lg, px-4 py-3, focus ring Mustard
- Labels: text-sm, font-medium, Jet, mb-2
- Image upload area: Dashed border, rounded-lg, p-8, hover bg-Silver lighter, drag-drop zone
- Action buttons: Primary (Mustard), Secondary (white with Jet border), gap-3

**Management Table:**
- Row hover: bg-Silver lighter
- Actions: Icon buttons, Mustard on hover
- Delete confirmation modal with backdrop blur

### Authentication Pages

**Login/Register Cards:**
- Centered max-w-md, bg-Silver, rounded-2xl, p-10, shadow-xl
- Logo/brand at top, mb-8
- Form fields: gap-5
- Submit button: w-full, Mustard bg, Jet text, py-3, rounded-lg
- Switch link: text-center, mt-6, Jet 60% opacity with Mustard link

### Buttons
**Primary (Mustard):**
- Rounded-lg, px-6 py-2.5, font-medium
- Hover: #E6C245, transform scale-[1.02]
- Active: slight shadow inset

**Secondary (White/Silver):**
- Border Jet 20% opacity, bg-white
- Hover: bg-Silver lighter

**Tertiary (Text):**
- No background, Mustard text
- Hover: underline

### Modals & Overlays
- Backdrop: rgba(36, 34, 27, 0.7) with backdrop-blur-sm
- Modal: bg-Silver, rounded-2xl, p-8, max-w-lg, shadow-2xl
- Close button: top-right, Jet 60% opacity, hover Jet

## Images

### Hero Section (Landing/Home)
Large hero image showcasing organized link cards or digital workspace aesthetic. Full-width, h-[500px], with gradient overlay (Jet to transparent). Centered text overlay with CTA buttons using blurred background (backdrop-blur-md, bg-Jet/20).

### Link Card Thumbnails
Each saved link requires an image (user-uploaded or URL). Images are cropped to 16:9, object-cover, with rounded-lg corners. Fallback: Mustard gradient placeholder with link icon.

### Empty States
Illustration or icon-based graphics for empty dashboard (no links yet), search no results, category empty. Use Mustard accent on Silver background.

## Interactive States

### Hover
- Cards: Lift with shadow-lg, translate-y-[-2px], transition 200ms
- Buttons: Brightness increase, slight scale
- Links: Mustard underline

### Focus
- All inputs: 2px Mustard ring, rounded-lg
- Buttons: Mustard outline offset

### Loading
- Skeleton screens using Silver with shimmer animation
- Spinner: Mustard with Jet background circular progress

## Animations
Minimal, purposeful animations only:
- Card hover: Transform + shadow transition (200ms ease-out)
- Page transitions: Fade-in (300ms)
- Modal: Scale from 95% to 100% with fade (200ms)
- No scroll-triggered or autoplay animations

## Responsive Behavior
- **Mobile (<640px):** Single column cards, collapsible search, hamburger menu
- **Tablet (640-1024px):** 2 column cards, visible search, condensed spacing
- **Desktop (>1024px):** 3-4 column cards, full navigation, generous spacing