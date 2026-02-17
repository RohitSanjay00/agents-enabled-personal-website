# AGENTS.md - Guide for AI Agents Working on This Template

## YOUR ROLE AS AN AGENT

You are helping customize this personal website template. **ALWAYS ask clarifying questions before making changes** to understand the user's vision.

## STARTING QUESTIONS TO ASK

When a user asks you to customize this template, ask these questions:

1. **"What's your name?"** - For hero text, about section, and page title
2. **"What do you do? What's your profession or main role?"** - For hero subtitle and card descriptions
3. **"Tell me 3-5 things that describe who you are"** - For the "Who Am I?" cards (e.g., Developer, Designer, Problem Solver, etc.)
4. **"What are 3-5 key milestones in your journey?"** - For the timeline (dates and brief descriptions)
5. **"What are your top skills?"** - For the skill constellation
6. **"What's your LinkedIn URL and email?"** - For the contact section
7. **"Do you have a preferred color scheme, or should I keep the black/white design?"**
8. **"Do you want to add a photo? If so, where should it go?"**

## FILE LOCATIONS QUICK REFERENCE

### Personal Info Updates
| What to Change | File Path | What to Look For |
|----------------|-----------|------------------|
| Page title & meta | `index.html` | `<title>` and `<meta name="description">` |
| Project name | `package.json` | `"name"` field |
| Hero text | `src/sections/Hero/Hero.tsx` | `lines={['Welcome to', ...]}` |
| About section | `src/sections/About/About.tsx` | Text in `<motion.p>` |
| Navigation logo | `src/components/Navigation/Navigation.tsx` | `text="ABC"` in `<Logo />` |
| Contact info | `src/sections/Contact/Contact.tsx` | LinkedIn URL and email |

### Content Sections
| Section | File Path | Data to Update |
|---------|-----------|----------------|
| Who Am I cards | `src/sections/WhoAmI/WhoAmI.tsx` | `const cards = [...]` array |
| Journey timeline | `src/sections/Journey/Journey.tsx` | `const timelineEvents = [...]` array |
| Skills constellation | `src/components/SkillConstellation/SkillConstellation.tsx` | `const defaultSkills = [...]` array |

### Styling
| What to Style | File Pattern | Notes |
|---------------|--------------|-------|
| Section styles | `src/sections/[SectionName]/[SectionName].module.css` | Component-specific styles |
| Component styles | `src/components/[Component]/[Component].module.css` | Reusable component styles |
| Global styles | `src/styles/global.css` | Body, resets, base styles |
| CSS variables | `src/styles/variables.css` | Colors, spacing, fonts |

## CUSTOMIZATION WORKFLOW

### Step 1: Gather Information
Ask the user for their personal details using the questions above.

### Step 2: Update Basic Info
Start with these files in order:
1. `index.html` - Update title
2. `package.json` - Update project name
3. `src/sections/Hero/Hero.tsx` - Personalize welcome message
4. `src/sections/About/About.tsx` - Add their bio
5. `src/components/Navigation/Navigation.tsx` - Update logo initials

### Step 3: Update Content Sections
For each section, read the current file first, then modify:

**Who Am I Cards** (`src/sections/WhoAmI/WhoAmI.tsx`):
```typescript
const cards = [
  {
    id: 1,
    title: '[User Role 1]',      // ← Update this
    description: '[Description]', // ← Update this
    color: '#FF6B6B',            // ← Optional: change color
    icon: '🎯'                   // ← Optional: change emoji
  },
  // ... more cards
];
```

**Journey Timeline** (`src/sections/Journey/Journey.tsx`):
```typescript
const timelineEvents = [
  {
    year: 2020,                  // ← Update year
    title: '[Event Title]',      // ← Update title
    description: '[Description]', // ← Update description
    icon: '🎓'                   // ← Optional: change emoji
  },
  // ... more events
];
```

**Skills** (`src/components/SkillConstellation/SkillConstellation.tsx`):
```typescript
const defaultSkills: Skill[] = [
  {
    id: 'skill1',
    name: '[Skill Name]',        // ← Update name
    level: 9,                    // ← Update proficiency (1-10)
    category: '[Category]',      // ← Update category
    icon: '⭐',                  // ← Update emoji
    x: 30, y: 40                 // ← Position (optional)
  },
  // ... more skills
];
```

### Step 4: Update Contact
In `src/sections/Contact/Contact.tsx`:
- Line ~9: Update email in `navigator.clipboard.writeText('...')`
- Line ~52: Update LinkedIn URL in `href="..."`
- Line ~66: Update displayed LinkedIn text
- Line ~90: Update displayed email

### Step 5: Styling (if requested)
If user wants custom colors:
1. Check `src/styles/variables.css` for CSS variables
2. Update section-specific `.module.css` files
3. Keep the design minimal and Apple-inspired

## IMPORTANT REMINDERS

- **Always read files before editing** - Use the Read tool first
- **Preserve the animation logic** - Only change content, not Framer Motion code
- **Test after changes** - Run `bun run dev` to verify
- **Ask before adding features** - "Would you like me to add X, or keep it simple?"
- **Keep it minimal** - This is an Apple-inspired design, avoid clutter

## COMMON USER REQUESTS

| Request | Files to Edit |
|---------|---------------|
| "Change my name" | `index.html`, `Hero.tsx`, `About.tsx` |
| "Add a photo" | Ask where, then add to `public/` folder and reference in component |
| "Change colors" | `variables.css` and relevant `.module.css` files |
| "Add more cards/events/skills" | Extend the arrays in respective section files |
| "Remove a section" | Comment out in `src/App.tsx` |
| "Add a new section" | Create new folder in `src/sections/`, add to `App.tsx` |

## PROJECT OVERVIEW

- **Name**: Personal Website Template
- **Type**: Single-page personal website with Apple-inspired design
- **Tech Stack**: React 18 + TypeScript + Vite + Framer Motion + CSS Modules
- **Runtime**: Bun (v1.0+)

### Design System
- **Colors**: Black (#000000) background, white text, subtle grays
- **Typography**: System fonts (SF Pro on macOS)
- **Animations**: Smooth, purposeful, Apple-like (Framer Motion)
- **Style**: Minimal, premium, scroll-based sections

## DEVELOPMENT COMMANDS

```bash
bun install      # Install dependencies
bun run dev      # Start development server (localhost:5173)
bun run build    # Build for production (outputs to dist/)
bun run preview  # Preview production build
```

## ARCHITECTURE

```
src/
├── sections/           # Page sections (top to bottom)
│   ├── Hero/          # Welcome message with typewriter animation
│   ├── WhoAmI/        # Card carousel showing roles/identities
│   ├── Journey/       # Timeline of life/career events
│   ├── Skills/        # Interactive skill constellation
│   ├── About/         # About me text section
│   └── Contact/       # LinkedIn & Email cards
├── components/        # Reusable UI components
│   ├── Navigation/    # Header with logo and nav bubble
│   ├── CardCarousel/  # Horizontal scrolling card container
│   ├── SkillConstellation/  # Network graph of skills
│   ├── PathJourney/   # Animated timeline path
│   └── [others]       # Bubble, Logo, AnimatedText, etc.
├── styles/            # Global styles and CSS variables
│   ├── global.css     # Base styles
│   └── variables.css  # Color variables
└── main.tsx           # Entry point
```

## DEPLOYMENT

After `bun run build`:
- Static files in `dist/` folder
- Deploy to Vercel, Netlify, GitHub Pages, or any static host
- No server-side rendering needed

---

**Remember**: When in doubt, ask the user! This is their personal brand - get their input on content, style, and features.
