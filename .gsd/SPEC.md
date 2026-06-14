# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
An AI-Powered Learning Companion for Bharat (VidyaAI) that acts as a personalized tutor, study planner, and feedback coach. It adapts to student needs and is designed to support regional Indian languages (Hindi, Telugu, Tamil, Bengali, etc.).

## Goals
1. **Adaptive Learning & Tutoring** — Step-by-step tutoring (hints, not answers) to guide students through problems.
2. **Localization** — Multilingual support in Hindi, Telugu, Tamil, Bengali, and more, including text-to-speech.
3. **Syllabus & Planner Mapping** — Instant adaptive study planner tailored to target exams (like JEE Mains, NEET).
4. **Academic Integrity** — Focus on authentic learning, helping students understand concepts instead of cheating.
5. **Premium Visuals & Interactivity** — Dark glassmorphic design system with Claymorphism and Neo-brutalism accents.

## Non-Goals (Out of Scope)
- Generating homework solutions directly (strict compliance with academic integrity).
- Admin panel/course management for schools in the first version.

## Constraints
- Regional language voice processing should ideally use lightweight, efficient client-side or accessible APIs.
- Mobile-responsive interface is a high priority as most target students use mobile devices.

## Success Criteria
- [x] Landing page: remove nav buttons and Watch Demo CTA.
- [x] Sign-in Step 2: remove "Drop year" class, remove "Other" stream, change selector to 2x2 grid.
- [x] Sign-in Step 3: dynamic exam mapping (JEE Mains/Advanced for PCM; NEET for PCB; UPSC for Commerce/Humanities), update targetExam on stream changes, show only Hindi/Telugu/English.
- [x] AppShell: remove scan-line animation overlay.
- [x] StudentContext: compute examDate dynamically (1 year from today).
- [ ] Settings page fixes: remove "Drop year" from Class select, stream exam options update dynamically, save button shows spinner.
- [ ] Dashboard fixes: Mastery overview streams match profile.stream, schedule items toggle done state on click, quick AI input navigates to /tutor, FAB is visible at bottom-right.
- [ ] Sidebar upgrades: Tooltips appear on hover, avatar has progress ring, streak flame pulses.
- [ ] Design System overlays: clay-btn on all primary CTAs, inner top-edge highlight on GlassCards, hover-lift on interactive elements, ring-glow on MasteryRing, animate-word-flip on cycling hero text.
- [ ] Page-by-page visual Polish: recording state on tutor mic button, neon-border-active on languages page active card, tab slide-in animation on Integrity tab changes, smooth max-height transition on progress SubjectAccordion.
- [ ] Build & verification: clean `tsc --noEmit` and `npm run build`.

