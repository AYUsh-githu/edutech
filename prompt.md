<USER_REQUEST>
# VidyaAI — Full Stack Agent Prompt
## Role: Senior Full-Stack Engineer + UI/UX Designer
## Scope: Logical fixes + complete visual + interactivity overhaul

You have full filesystem access to `C:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor`.
Tech stack: React + TanStack Router + Tailwind + TypeScript + Vite + Bun.
CSS lives in `src/styles.css`. Design tokens are CSS vars in `:root`.
Primary color: `#FF6B2B` (orange). Fonts: Sora (display), DM Sans (body).
Run `tsc --noEmit` after every section to confirm zero type errors.
Do NOT break any existing animation names or CSS variable names.

---

## DESIGN PHILOSOPHY
The visual language is **Layered Dark Glassmorphism as the base**, enriched with:
- **Claymorphism** → puffy, soft 3D multi-shadow treatment for badges, pills, and CTA buttons
- **Neo-brutalism** → oversized bold stat numbers with high contrast
- **Minimalism** → generous whitespace, no decoration that doesn't serve function
- **Motion design** → every state change is animated; nothing pops in/out without easing

The three rules of interactivity: (1) Every clickable thing shows intent on hover, (2) Every state change is animated, (3) Every action gives visual feedback.

---

## ═══ SECTION A: LOGICAL FIXES ═══

### A1. Landing Page — `src/routes/index.tsx`
1. In the `<nav>` block, remove the entire right-side `<div className="flex items-center gap-3">` that renders the "Sign In" link and "Get Started"/"Dashboard" button. Keep only logo + center nav links.
2. In the HERO section, remove the `<button>` with `<Play />` "Watch Demo" entirely. Leave only the primary CTA Link+MagneticButton.
3. After removing, set the nav to `justify-between` with just logo left and nav links centered — no right cluster.

### A2. Sign-in — `src/routes/signin.tsx`
1. Update `CLASSES`: remove "Drop year" → `["Class 9", "Class 10", "Class 11", "Class 12"]`.
2. Update `STREAMS`: remove "Other" → `["Science (PCM)", "Science (PCB)", "Commerce", "Humani
<truncated 27674 bytes>
tery Overview match profile.stream; schedule items toggle done-state on click; quick AI input navigates to /tutor; FAB visible at bottom-right
- [ ] Settings: no "Drop year"; exam options update when stream changes
- [ ] Sidebar: tooltips appear on hover; avatar has progress ring; streak flame pulses
- [ ] All primary CTA buttons have clay-btn effect (3D puffy hover)
- [ ] Glass cards have inner top-edge highlight line
- [ ] All interactive buttons have hover-lift micro-interaction
- [ ] MasteryRing has ring-glow drop-shadow
- [ ] Cycling hero text uses animate-word-flip
- [ ] AI Tutor mic button has recording animation state
- [ ] Languages page: active card has neon-border-active
- [ ] Integrity Suite tab content slides in on tab change
- [ ] Settings save button shows loading spinner
- [ ] Progress SubjectAccordion uses smooth max-height transition
- [ ] No console errors in browser
- [ ] Mobile layout is not broken (test at 375px viewport width)

---
*Prompt crafted by: Claude (acting as Senior UI/UX Designer + Full-Stack Engineer)*
*For project: VidyaAI — AI-Powered Learning Companion for Bharat*
*Total files affected: 10 source files + 1 CSS file*
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-06-14T01:10:31+05:30.

The user's current state is as follows:
Active Document: c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor\.gsd\ROADMAP.md (LANGUAGE_MARKDOWN)
Cursor is on line: 1
Other open documents:
- c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor\.gsd\DECISIONS.md (LANGUAGE_MARKDOWN)
- c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor\.gsd\JOURNAL.md (LANGUAGE_MARKDOWN)
- c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor\.gsd\ROADMAP.md (LANGUAGE_MARKDOWN)
- c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor\.gitignore (LANGUAGE_UNSPECIFIED)
- c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor\.gsd\STATE.md (LANGUAGE_MARKDOWN)
Running terminal commands:
- npm run dev (in c:\Users\santo\OneDrive\Desktop\RTP\vidyaai-tutor, running for 12m11s)
</ADDITIONAL_METADATA>