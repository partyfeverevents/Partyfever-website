# Party Fever 38° - Project Outline

## File Structure
```
/mnt/okcomputer/output/
├── index.html              # Main landing page
├── main.js                 # Core JavaScript functionality
├── resources/              # Media assets directory
│   ├── hero-background.png # Generated fire background
│   ├── gallery-1.jpg       # Nightclub dance floor
│   ├── gallery-2.jpg       # DJ performance
│   ├── gallery-3.jpg       # Students dancing
│   ├── gallery-4.jpg       # Neon club interior
│   ├── gallery-5.jpg       # Party crowd energy
│   ├── gallery-6.jpg       # Madrid nightlife
│   ├── gallery-7.jpg       # Electronic music festival
│   ├── gallery-8.jpg       # Colorful lights club
│   ├── gallery-9.jpg       # Young people dancing
│   └── gallery-10.jpg      # Student celebration
├── interaction.md          # Interaction design document
├── design.md              # Design style guide
└── outline.md             # This project outline
```

## Page Sections & Functionality

### 1. Navigation Header
- **Fixed position** with subtle background blur
- **Logo**: PARTY FEVER 38° with temperature animation
- **Menu items**: Home, Events, Gallery, Tickets, Contact
- **Mobile**: Hamburger menu with fire particle overlay

### 2. Hero Section
- **Background**: Generated fire/heat image with shader effects
- **Logo**: Large "PARTY FEVER 38°" with pulsing glow
- **Tagline**: "The hottest student parties in Madrid" (typewriter effect)
- **Temperature Display**: Interactive 38° gauge with hover effects
- **CTA Buttons**: 
  - "Buy Ticket" (primary orange glow)
  - "Join the Fever" (secondary outline)
  - "Next Event" (with arrow animation)

### 3. Upcoming Event Section
- **Event Card**: "Party Fever: Neon Night"
- **Details**: Date, Time, Location (OpuxVIP Club - Getafe)
- **Description**: "Join 300+ students from all over the world..."
- **Ticket Prices**: Early Bird / General / VIP with hover reveals
- **Map Integration**: Embedded Google Maps with custom orange theme
- **Animated Buy Button**: Fire glow effect with price display

### 4. Interactive Gallery
- **Grid Layout**: 3x3 responsive grid with fire particle overlay
- **Image Sources**: 10 high-quality nightlife photos from search
- **Hover Effects**: 
  - Image zoom with orange glow border
  - Caption reveal with slide-up animation
  - Temperature overlay showing "hotness" rating
- **Lightbox**: Full-screen image viewer with navigation
- **Captions**: "Good music. Great people. Unforgettable nights."

### 5. About / Who We Are
- **Brand Story**: International student event brand in Madrid
- **Mission**: Connect students through music and unforgettable nights
- **Feature Cards** (with glowing icons):
  - International Crowd (globe icon)
  - Top DJs (music note icon)
  - Best Clubs in Madrid (building icon)
- **Statistics**: Animated counters for events, students, countries

### 6. Ticket Selection Interface
- **Three Cards**: Early Bird / General / VIP
- **Interactive Elements**:
  - Hover reveals full benefits list
  - Quantity selector with smooth animations
  - Real-time price calculation
  - Temperature gauge showing "deal hotness"
- **Payment Options**: Stripe, PayPal, Bizum icons
- **Refund Policy**: Expandable section with fire-themed toggle

### 7. FAQ Accordion
- **Questions**: 
  - "Do I need my ID?"
  - "Can I buy tickets at the door?"
  - "Is there a dress code?"
  - "What's the minimum age?"
- **Interactive Toggles**: Red neon switches with glow effects
- **Search Function**: Filter questions with real-time results
- **Animation**: Smooth expand/collapse with fire particle effects

### 8. Community & Social
- **Social Icons**: Instagram, TikTok, WhatsApp, Telegram
- **Instagram Feed**: Embedded posts with orange overlay
- **Follow CTA**: "Don't miss our next event - follow us @partyfever.madrid"
- **Hover Effects**: Icon glow and bounce animations

### 9. Contact & Collaboration
- **Contact Form**: Name, Email, Message with fire validation
- **Email**: contact@partyfevermadrid.com (mailto link)
- **Collaboration Section**: "Want to collaborate?" with red border glow
- **Success Animation**: Fireworks effect on form submission

### 10. Footer
- **Background**: Black with subtle orange glow line
- **Logo**: Small PARTY FEVER 38° with temperature
- **Links**: Navigation, social media, legal
- **Copyright**: © 2025 Party Fever Madrid
- **Back to Top**: Floating button with flame icon

## Technical Implementation

### Core Libraries Integration
1. **Anime.js**: Button animations, page transitions, counter effects
2. **Pixi.js**: Fire particle systems, heat distortion background
3. **Shader-park**: Dynamic fire shaders for hero section
4. **Splitting.js**: Text reveal animations for headings
5. **Typed.js**: Typewriter effect for taglines
6. **Splide**: Image carousel with custom neon styling
7. **ECharts.js**: Temperature gauge for ticket sales visualization

### Interactive Features
- **Temperature Gauge**: Real-time hover effects with 38° branding
- **Ticket Calculator**: Dynamic pricing with smooth animations
- **Gallery Lightbox**: Touch-friendly navigation with swipe support
- **Form Validation**: Real-time feedback with fire-themed icons
- **Scroll Animations**: Reveal effects triggered at 50% viewport

### Performance Optimizations
- **Lazy Loading**: Images load as they enter viewport
- **Compressed Assets**: WebP format with fallbacks
- **Minified Libraries**: CDN-hosted, gzipped resources
- **Mobile Performance**: Reduced particle counts on smaller screens

### Responsive Design
- **Mobile First**: Touch-optimized interactions
- **Tablet Adaptation**: Adjusted grid layouts and spacing
- **Desktop Enhancement**: Full particle effects and hover states
- **High DPI**: Retina-ready images and crisp typography

## Content Strategy

### Brand Voice
- **Energy**: Exclamation points, action words, temperature metaphors
- **Inclusivity**: "Students from all over the world" messaging
- **Exclusivity**: "Premium", "VIP", "hottest parties" positioning
- **Urgency**: Limited time offers, "don't miss out" language

### SEO Considerations
- **Title**: "Party Fever 38° - Hottest Student Parties in Madrid"
- **Meta**: Nightlife, students, Madrid, events, tickets keywords
- **Alt Text**: Descriptive image captions for accessibility
- **Structured Data**: Event schema for upcoming parties

This comprehensive outline ensures every aspect of the Party Fever 38° brand is captured in a single, immersive web experience that converts visitors into ticket buyers.