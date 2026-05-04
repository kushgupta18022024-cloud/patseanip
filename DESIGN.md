# Design Brief

## Direction

PatseanIP Professional Services — A prestigious patent & trademark research firm website with refined typography, deep navy foundation, and warm gold accents conveying legal authority and surgical precision.

## Tone

Refined, professional premium without sterility: editorial-meets-legal-tech with bold typographic hierarchy, deliberate spacing, and authoritative visual language.

## Differentiation

Large animated service counters (10,000+) in warm gold paired with elegant sans-serif typography creates premium prestige absent in generic corporate tech.

## Color Palette

| Token           | OKLCH           | Role                    |
|-----------------|-----------------|-------------------------|
| background      | 0.13 0.022 250  | Deep navy, main surface |
| foreground      | 0.92 0.012 250  | Off-white text          |
| card            | 0.17 0.025 250  | Service card background |
| primary         | 0.72 0.18 70    | Warm gold CTAs & accent |
| accent          | 0.68 0.14 40    | Copper for highlights   |
| border          | 0.28 0.025 250  | Subtle dividers         |
| destructive     | 0.55 0.22 25    | Error/alert red         |
| muted           | 0.25 0.02 250   | Secondary text          |

## Typography

- Display: Space Grotesk — modern geometric headings, hero taglines, section titles
- Body: General Sans — readable content, labels, descriptions
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Multi-layered card hierarchy with subtle shadows (0 4px 12px rgba(0,0,0,0.3)) on service cards; minimalist borders on lower-elevation surfaces.

## Structural Zones

| Zone    | Background                    | Border          | Notes                                |
|---------|-------------------------------|-----------------|--------------------------------------|
| Header  | bg-background, border-b       | border/0.5      | Navigation with dark background      |
| Hero    | bg-background, accent overlay | —               | Large tagline, animated entry        |
| Services| Alternating bg-card/bg-muted  | border          | Grid layout, 4 cols on lg, 2 on md   |
| Content | bg-background                 | border-t/border-b | Spacious sections, 3rem gaps        |
| Footer  | bg-card, border-t              | border          | Contact, social links, dark footer   |

## Spacing & Rhythm

Spacer: 3rem (48px) between major sections; 1.5rem (24px) between card items; 1rem (16px) micro-spacing within cards. Grid density: 4 cols on lg (1024px+), 2 cols on md (768px), 1 col on sm.

## Component Patterns

- Buttons: Filled gold (primary) on dark bg, hover lifting with shadow, rounded-lg (10px). Outline variants for secondary actions.
- Cards: Rounded corners (12px), subtle border, interior padding 1.5rem, hover scale transform (1.02) with transition-smooth.
- Badges: Inline gold text with `underline-accent` bottom border; counters animated with `counter-animate` class.
- Service Icons: Gold accent color, 48px, centered in card header.

## Motion

- Entrance: Fade + scale (0.95 → 1.0) on card load, staggered 100ms intervals per card.
- Hover: Scale up (1.02), shadow lift, transition-smooth (300ms ease).
- Counters: Animate from 0 to target on scroll visibility, text-accent-gold color.
- Decorative: Subtle fade on section scroll-in, no bouncy easing.

## Constraints

- Never use generic blue; all accents are warm gold (primary) or copper (accent).
- All colors consumed via OKLCH CSS variables; no hex or rgb literals.
- Maintain 0.7+ lightness difference for foreground-on-background contrast (AA+ standard).
- Type hierarchy relies on size, weight, and font-family, not color alone.
- Justify every visual treatment: if a surface lacks a border, explain why in component docs.

## Signature Detail

Animated service counters in warm gold (10,000+ completed searches) paired with premium sans-serif typography create prestige and operational confidence distinctly missing in generic law firm UI.
