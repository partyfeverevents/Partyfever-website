# Party Fever 38° - Design Style Guide

## Design Philosophy

### Visual Language
**Feverish Energy**: The design embodies the intense heat and excitement of Madrid's student nightlife scene. Every element should pulse with energy and create an immersive, nightclub atmosphere that makes visitors feel the heat before they even arrive.

**Premium Nightclub Aesthetic**: Drawing inspiration from high-end Madrid clubs like Opium and Kapital, the design balances bold, attention-grabbing elements with sophisticated typography and layout principles.

**Digital Temperature Theme**: The "38°" concept is woven throughout the design through temperature gauge animations, heat-based color transitions, and feverish visual effects.

## Color Palette

### Primary Colors
- **Deep Black (#000000)**: Primary background color, creating the nightclub atmosphere
- **Glowing Orange (#FF6600)**: Main accent color for highlights, buttons, and glow effects
- **Fiery Red (#FF3300)**: Secondary accent for temperature effects and urgent CTAs
- **Pure White (#FFFFFF)**: Typography and contrast elements

### Gradient Combinations
- **Fire Gradient**: #FF6600 → #FF3300 (primary button hover states)
- **Heat Wave**: #000000 → #FF6600 (hero section background overlay)
- **Temperature Glow**: #FF1A1A → #FF6600 (digital temperature displays)

### Supporting Colors
- **Dark Charcoal (#1A1A1A)**: Section dividers and card backgrounds
- **Warm Gray (#333333)**: Subtle text and secondary elements
- **Neon Accent (#FF1A1A)**: Digital temperature readings and emergency alerts

## Typography

### Primary Font Stack
**Headings**: "Bebas Neue", "Montserrat Extra Bold", sans-serif
- Bold, geometric letterforms that command attention
- Used for main headings, CTAs, and brand elements
- Letter-spacing: 0.05em for enhanced readability

### Secondary Font Stack
**Body Text**: "Montserrat", "Inter", sans-serif
- Clean, modern sans-serif for optimal readability
- Used for descriptions, form fields, and body content
- Font-weight: 400 (regular), 600 (semibold for emphasis)

### Typography Scale
- **H1 (Hero)**: 4rem (64px) - Bold, glowing effects
- **H2 (Section)**: 2.5rem (40px) - Fire gradient overlay
- **H3 (Subsection)**: 1.75rem (28px) - Orange accent color
- **Body**: 1rem (16px) - White text with proper contrast
- **Small**: 0.875rem (14px) - Secondary information

## Visual Effects & Animations

### Core Libraries Implementation
1. **Anime.js**: Smooth property animations, stagger effects, and morphing transitions
2. **Pixi.js**: Fire particle systems and heat distortion effects
3. **Shader-park**: Background fire shaders and temperature visualization
4. **Splitting.js**: Text reveal animations with flame-like emergence
5. **Typed.js**: Typewriter effects for taglines with glowing cursor
6. **Splide**: Image carousels with neon glow hover states
7. **ECharts.js**: Temperature gauge visualizations for ticket sales

### Animation Principles
- **Fire-Inspired Easing**: Custom cubic-bezier curves mimicking flame movement
- **Temperature-Based Timing**: Faster animations (200-300ms) for "hot" interactions
- **Glow Transitions**: Smooth opacity and blur radius changes for neon effects
- **Particle Systems**: Floating embers and heat distortion for atmospheric depth

### Hover Effects
- **Button Glow**: 0px 0px 20px rgba(255, 102, 0, 0.8) with 300ms transition
- **Image Lift**: transform: translateY(-10px) with intensified orange glow
- **Card Temperature**: Border gradient animation from orange to red
- **Text Fire**: Color cycling from orange to red with subtle text-shadow

## Layout & Composition

### Grid System
- **Desktop**: 12-column grid with 80px gutters
- **Tablet**: 8-column grid with 40px gutters  
- **Mobile**: 4-column grid with 20px gutters

### Section Spacing
- **Hero Section**: Full viewport height with centered content
- **Content Sections**: 120px vertical padding on desktop, 80px on mobile
- **Component Spacing**: 40px between major elements, 20px between related items

### Visual Hierarchy
- **Z-Index Layers**: Background (0), Content (10), Navigation (20), Modals (100)
- **Glow Effects**: Subtle outer glow for depth without overwhelming content
- **Temperature Metaphors**: Hot elements (CTAs) get more intense glow and animation

## Interactive Elements

### Button Styles
- **Primary CTA**: Orange background, white text, intense glow on hover
- **Secondary**: Transparent background, orange border, glow fill on hover
- **Danger/Alert**: Red background with pulsing animation for urgent actions

### Form Elements
- **Input Fields**: Dark background with orange focus states
- **Validation**: Red error states with flame icons, green success with checkmarks
- **Temperature Slider**: Custom orange-to-red gradient track for ticket selection

### Navigation
- **Header**: Fixed position with subtle background blur
- **Active States**: Orange underline with glow effect
- **Mobile Menu**: Full-screen overlay with fire particle background

## Responsive Considerations

### Breakpoints
- **Mobile**: 320px - 768px (Single column, stacked elements)
- **Tablet**: 768px - 1024px (Two-column layout, condensed spacing)
- **Desktop**: 1024px+ (Full multi-column layout with all effects)

### Mobile Optimizations
- **Touch Targets**: Minimum 44px for all interactive elements
- **Glow Effects**: Reduced intensity to prevent performance issues
- **Typography**: Smaller scale but maintained hierarchy
- **Animations**: Simplified particle effects for better performance

## Brand Integration

### Logo Treatment
- **Primary**: "PARTY FEVER 38°" in Bebas Neue with orange glow
- **Temperature Element**: "38°" gets special animation treatment
- **Sizing**: Minimum 120px width for legibility

### Consistent Elements
- **Temperature Motif**: 38° references throughout design
- **Fire Metaphors**: "Hottest parties", "burning energy", "fever pitch"
- **Madrid Identity**: Subtle Spanish influences in color and energy

This design system creates a cohesive, immersive experience that makes visitors feel the heat and energy of Madrid's premier student nightlife brand.