# Project memory

## Product intent & audience

- AUVYON Studio: independent/founder-led digital design studio seeking first paying clients
- Single-page marketing homepage showcasing services, portfolio concepts, process, about, and contact
- Audience: businesses needing premium websites, development, AI/automation, or digital experiences
- Portfolio projects are labeled "STUDIO CONCEPT" — fictional, not real clients
- No fabricated employees, awards, testimonials, history, office locations, or statistics
- No invented social media accounts

## Brand personality & voice

- Premium, futuristic, minimal, monochromatic metallic
- Confident editorial tone; uppercase section labels; short impactful headlines
- Professional but not corporate; forward-thinking and design-led
- Currency references use ₹ (INR) in budget options

## Visual design & UX direction

- Monochromatic palette: obsidian / graphite / steel / silver tones
- Typography: Sora (headlines), Inter (body), IBM Plex Mono (labels)
- Architectural design language: grid lines, hairline borders, registration marks, metallic sheens, subtle grain texture
- Layout: strong editorial grid, alternating section compositions, visual variety between sections
- Interactions: smooth scrolling, sticky scroll-aware nav, scroll-reveal animations, subtle hover states, animated mobile menu
- All animations respect `prefers-reduced-motion`
- Fully responsive: desktop editorial layout → tablet reorganized → mobile stacked, touch-friendly, no horizontal overflow
- Reusable components: Navigation, Buttons, SectionHeadings, ServiceBlocks, PortfolioProjects, ProcessSteps, ContactForm, Footer
- Hero and About artwork are the official supplied PNGs (`AUVYON_Hero_Final.png`, `AUVYON_About_Final.png`), displayed static with `object-contain`, preserved aspect ratio — no parallax, hover, or animation on these images; never regenerate/reinterpret this branding
- Hero frame is 16:9 landscape (`aspect-video`, full width, no fixed/min-height) — no black letterboxing; About image may still be letterboxed

## Decisions, constraints & rationale

- Tech: Vite + React + TypeScript + Tailwind CSS + Lucide React
- Contact form is front-end only — validated client-side with success state, but no backend wired; must be honestly labeled until a real backend (Supabase or email service) is integrated
- Hero/About use supplied image assets directly (user-mandated); strict scope: no redesign, copy, layout, or styling changes when swapping artwork; "FIG.01" label removed from Hero, "BUILDING WHAT'S NEXT" caption retained
- Hero artwork container was corrected from near-square (which produced empty black bands) to 16:9 with fixed heights removed; image remains static, full-width, uncropped
- Portfolio uses three concept projects: Noir Atelier (luxury fashion), Forma Architecture (architecture), Ember & Oak (restaurant/hospitality)
- Build and typecheck pass cleanly; Hero 16:9 fix verified on desktop and mobile

## Open questions & assumptions

- Contact form backend integration pending (Supabase or email service)
- No real portfolio projects yet; all three are studio concepts
- Other sections (Services, Portfolio, etc.) still rely on CSS/SVG artwork; whether supplied imagery will extend there is unknown
- Founder photo intentionally omitted; abstract geometric mark used instead