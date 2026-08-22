---
name: Kinetic Precision
colors:
  surface: '#fcf8fb'
  surface-dim: '#dcd9dc'
  surface-bright: '#fcf8fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7ea'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#414755'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#717786'
  outline-variant: '#c1c6d7'
  surface-tint: '#005bc1'
  primary: '#0058bc'
  on-primary: '#ffffff'
  primary-container: '#0070eb'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#106e00'
  on-secondary: '#ffffff'
  secondary-container: '#38fe13'
  on-secondary-container: '#107100'
  tertiary: '#006672'
  on-tertiary: '#ffffff'
  tertiary-container: '#008190'
  on-tertiary-container: '#f7feff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#79ff5b'
  secondary-fixed-dim: '#2ae500'
  on-secondary-fixed: '#022100'
  on-secondary-fixed-variant: '#095300'
  tertiary-fixed: '#9cf0ff'
  tertiary-fixed-dim: '#00daf3'
  on-tertiary-fixed: '#001f24'
  on-tertiary-fixed-variant: '#004f58'
  background: '#fcf8fb'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
  surface-alt: '#F5F5F7'
  surface-pure: '#FFFFFF'
  data-active: '#39FF14'
  data-tech: '#00E5FF'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  margin-mobile: 20px
  margin-desktop: 80px
  gutter: 24px
  section-gap: 160px
---

## Brand & Style

The design system is engineered to evoke a sense of high-performance luxury and relentless energy. It targets a demographic that balances professional excellence with peak physical activity. The aesthetic is a fusion of **Corporate Modern** and **High-Contrast Bold**, creating a "tech-luxe" environment that feels both authoritative and vibrant.

The visual narrative relies on extreme clarity, airy compositions, and sudden bursts of electric color to highlight performance data. It mimics the precision of high-end horology while maintaining the fluid responsiveness of modern software. Large-scale imagery and bold typography create a cinematic experience that emphasizes product craftsmanship and lifestyle integration.

## Colors

The palette is anchored in a sophisticated "Pure White" and "Deep Charcoal" foundation to establish a premium backdrop. 

- **Primary Blue (#007AFF):** Used for primary actions, connectivity indicators, and brand-level messaging. It represents the "Smart" in Smartwatch.
- **Vibrant Accents:** Neon Green and Electric Cyan are reserved strictly for health metrics, active states, and performance data. These should be used sparingly against white or light gray surfaces to maintain their "glow" effect without overwhelming the user.
- **Neutrals:** We utilize a specific off-white (#F5F5F7) for section backgrounds to create soft separation between content blocks, ensuring the layout feels layered rather than flat.

## Typography

Typography is a primary carrier of the brand’s energy. 

- **Headlines:** Montserrat is utilized for its geometric stability and modern weight. Tight letter-spacing (kerning) is mandatory for large headlines to create a "locked-in" professional look. Use `display-lg` for hero sections where the product name or key value proposition is featured.
- **Body:** Inter provides a neutral, highly legible counterpart that handles technical specs and long-form copy with ease. 
- **Scale:** On mobile, headline sizes should aggressively scale down while maintaining their bold weight to preserve the visual hierarchy without causing excessive line-breaking.

## Layout & Spacing

This design system uses a **Fluid Grid** model with a strong emphasis on "breathable" verticality. 

- **Grid:** A 12-column layout for desktop and a 4-column layout for mobile. 
- **Rhythm:** An 8px base unit drives all spacing. For high-end product storytelling, use exaggerated vertical gaps (`section-gap`) of 160px between major feature blocks to allow each watch feature to be processed individually.
- **Safe Areas:** Ensure a minimum of 20px side margins on mobile to maintain the "airy" feel even on small screens.

## Elevation & Depth

To maintain a premium "Apple-like" feel, depth is achieved through **Tonal Layers** and **Ambient Shadows** rather than heavy textures.

- **The Surface Hierarchy:** The lowest level is the light gray background (#F5F5F7). Interactive cards and primary content containers sit on top in pure white (#FFFFFF).
- **Shadows:** Use very large blur radii (30px+) with extremely low opacity (4-8%) and a subtle blue tint in the shadow color. This makes elements appear to float gently above the surface rather than sitting heavily on it.
- **Glassmorphism:** Use backdrop blurs (20px) on sticky navigation bars to provide a sense of continuity as users scroll through vibrant product imagery.

## Shapes

The shape language reflects the physical hardware of a high-end smartwatch. 

- **Containers:** A standard radius of `1rem` (16px) is used for cards and main UI containers, mimicking the rounded corners of a watch face.
- **Interactive Elements:** Buttons should use slightly more pronounced roundedness or full pills to distinguish them as touchable targets. 
- **Consistency:** Avoid sharp 0px corners entirely, as they contradict the ergonomic and human-centric focus of wearable technology.

## Components

- **Buttons:** Primary buttons use a solid #007AFF fill with white text. Hover states should involve a slight lift (increase shadow) and a brightness shift. Secondary buttons should be ghost-style with a 1.5px border.
- **Cards:** Product feature cards should have no visible border; instead, use the subtle ambient shadow and white background to define the edges against the #F5F5F7 surface.
- **Health Chips:** Use small, high-saturation pills (using the secondary Neon or Cyan colors) to tag specific tech specs or health metrics. Use dark text on these bright backgrounds for contrast.
- **Input Fields:** Minimalist design with a bottom-only border that transitions to the primary blue on focus. 
- **Icons:** Use 1.5pt stroke weight icons. Icons should be monolinear and never filled, maintaining the technical "blueprint" aesthetic.
- **Feature Grids:** Use a mix of 1-column and 2-column spans to create a dynamic visual cadence that keeps the user engaged during long scrolls.