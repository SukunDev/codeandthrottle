---
name: Code & Throttle
colors:
  surface: '#101419'
  surface-dim: '#101419'
  surface-bright: '#36393f'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#181c21'
  surface-container: '#1c2025'
  surface-container-high: '#272a30'
  surface-container-highest: '#32353b'
  on-surface: '#e0e2ea'
  on-surface-variant: '#c0c7d4'
  inverse-surface: '#e0e2ea'
  inverse-on-surface: '#2d3136'
  outline: '#8b919d'
  outline-variant: '#414752'
  surface-tint: '#a2c9ff'
  primary: '#a2c9ff'
  on-primary: '#00315c'
  primary-container: '#58a6ff'
  on-primary-container: '#003a6b'
  inverse-primary: '#0060aa'
  secondary: '#41dedc'
  on-secondary: '#003736'
  secondary-container: '#00c2c0'
  on-secondary-container: '#004a49'
  tertiary: '#ffba42'
  on-tertiary: '#432c00'
  tertiary-container: '#da9600'
  on-tertiary-container: '#4f3400'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d3e4ff'
  primary-fixed-dim: '#a2c9ff'
  on-primary-fixed: '#001c38'
  on-primary-fixed-variant: '#004882'
  secondary-fixed: '#63f8f6'
  secondary-fixed-dim: '#3ddbd9'
  on-secondary-fixed: '#00201f'
  on-secondary-fixed-variant: '#00504f'
  tertiary-fixed: '#ffddaf'
  tertiary-fixed-dim: '#ffba42'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#614000'
  background: '#101419'
  on-background: '#e0e2ea'
  surface-variant: '#32353b'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  xxl: 80px
  container-max: 1100px
  gutter: 24px
---

## Brand & Style

This design system establishes a high-performance, technical aesthetic for "Code & Throttle." The brand identity bridges the precise world of software engineering with the high-octane, kinetic reality of FPV drone piloting. 

The visual style is **Minimalist-Technical**. It avoids the clutter of traditional blogs in favor of a focused, terminal-inspired interface that feels like a professional IDE or a flight controller configuration tool. The mood is disciplined and sophisticated, using generous whitespace (negative space) to allow technical content to breathe. There are no gradients, shadows, or decorative flourishes; the beauty of the system is derived from its mathematical rhythm, sharp execution, and purposeful use of color.

## Colors

The palette is strictly dark-mode, rooted in deep slates and near-blacks to reduce eye strain during long-form reading. 

- **Primary Blue (#58A6FF):** Used for "Code" elements—links, primary actions, and syntax highlights. It represents stability and logic.
- **Secondary Teal (#3DDBD9):** Used for "Throttle" elements—status indicators, flight telemetry data, and secondary callouts. It represents speed and electrical energy.
- **Surface Strategy:** The background uses a deep #0D1117. Interactive elements and content cards sit on #161B22, creating a subtle, low-contrast lift that maintains a flat, modern appearance.
- **Borders:** Instead of shadows, use 1px solid borders in #30363D to define boundaries.

## Typography

The typography strategy employs a "system-focused" hierarchy. **Geist** provides a clean, neutral sans-serif foundation for prose, ensuring maximum readability for technical articles. **JetBrains Mono** is utilized for all "data" points, code snippets, and UI labels to reinforce the developer/pilot persona.

Headlines should be tight and impactful with slight negative letter-spacing. Body text uses a generous 1.6 line-height to ensure comfort during deep technical reads. All labels (tags, dates, categories) must use the Monospace font to distinguish metadata from content.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain a structured, editorial feel. The central content column is constrained to 1100px to prevent excessive line lengths.

- **Grid:** A 12-column grid is used for landing pages, while a single centered column is used for long-form articles.
- **Rhythm:** Spacing follows a strict 4px base unit. Vertical rhythm is expansive; use `xxl` (80px) spacing between major sections to emphasize the minimal aesthetic.
- **Mobile:** On devices <768px, margins shrink to 16px and the grid collapses to a single column. Vertical spacing is reduced by one level (e.g., `xl` becomes `lg`).

## Elevation & Depth

This design system rejects the use of shadows. Depth is communicated exclusively through **Tonal Layering** and **Line Work**.

- **Level 0 (Base):** #0D1117 - The foundation of the application.
- **Level 1 (Surfaces):** #161B22 - Card surfaces and input containers.
- **Level 2 (Overlays):** #1C2128 - Tooltips or active navigation states.

To separate elements, use a 1px solid border (#30363D). This creates a "blueprint" feel that aligns with engineering schematics and terminal emulators. Do not use backdrop blurs or transparency; maintain solid, opaque surfaces to preserve a high-performance, utilitarian vibe.

## Shapes

The shape language is "Soft-Technical." Elements use a subtle 4px (`0.25rem`) corner radius. This is enough to prevent the UI from feeling aggressive or "brutalist," but sharp enough to maintain a sense of precision. 

Large containers (cards) and small components (buttons, inputs) share the same `rounded-md` (4px) or `rounded-lg` (8px) values. Circular shapes are reserved exclusively for avatars or icon buttons.

## Components

### Buttons
Primary buttons use a solid #58A6FF fill with black text for maximum contrast. Secondary buttons use a ghost style: 1px border of #30363D with the Teal accent (#3DDBD9) applied only to the text.

### Cards
Cards use the #161B22 surface color. They have no shadow. On hover, the border color should shift from #30363D to #58A6FF to indicate interactivity.

### Code Blocks
Code blocks use a slightly darker shade than the surface (#090C10). They include a "label-sm" header indicating the language (e.g., "TS" or "C++") in the JetBrains Mono font.

### Inputs
Text fields are #0D1117 (background-matching) with a #30363D border. On focus, the border changes to the Teal accent (#3DDBD9).

### Data Viz / Telemetry
For drone-related posts, use simple, 1px stroke line charts using the Primary and Secondary accents. Avoid filled areas; keep charts wireframe-thin to match the technical aesthetic.