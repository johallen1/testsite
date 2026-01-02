# Calibrate Network - Design Style Guide

## Design Philosophy

### Brand Positioning
Calibrate Network positions itself as a premium, founder-focused 3PL provider that combines enterprise-level capabilities with personalized service. The design should convey **precision**, **reliability**, and **scalability** while maintaining a human, approachable feel.

### Core Design Principles
- **Precision**: Clean lines, exact alignments, and systematic spacing reflect the company's operational excellence
- **Trust**: Professional color palette and typography establish credibility with potential clients
- **Innovation**: Modern interfaces and subtle animations demonstrate technological sophistication
- **Accessibility**: Clear hierarchy and readable text ensure information is easily digestible

## Color Palette

### Primary Colors
- **Deep Navy**: `#1a2332` - Primary brand color, conveys trust and stability
- **Warm Gray**: `#6b7280` - Secondary text and subtle elements
- **Pure White**: `#ffffff` - Background and negative space

### Accent Colors
- **Calibrated Blue**: `#3b82f6` - Interactive elements, CTAs, links (Blue-500)
- **Success Green**: `#10b981` - Success states, positive metrics (Emerald-500)
- **Warning Amber**: `#f59e0b` - Highlights, important information (Amber-500)

### Neutral Palette
- **Light Gray**: `#f8fafc` - Section backgrounds (Slate-50)
- **Medium Gray**: `#e2e8f0` - Borders, dividers (Slate-200)
- **Dark Gray**: `#334155` - Body text (Slate-700)

## Typography

### Primary Font: Inter (Sans-serif)
- **Headers**: Inter Bold (700) - Clean, modern, highly readable
- **Subheaders**: Inter Semibold (600)
- **Body Text**: Inter Regular (400)
- **Captions**: Inter Medium (500)

### Font Hierarchy
- **H1**: 3.5rem (56px) - Hero headlines
- **H2**: 2.25rem (36px) - Section headers
- **H3**: 1.5rem (24px) - Subsection headers
- **Body**: 1rem (16px) - Standard text
- **Small**: 0.875rem (14px) - Captions, metadata

## Visual Language

### Layout Principles
- **Grid System**: 12-column responsive grid with 24px gutters
- **Spacing**: 8px base unit system (8, 16, 24, 32, 48, 64px)
- **Container**: Max-width 1200px with 24px horizontal padding
- **Sections**: 80px vertical padding for major sections

### Component Styling
- **Buttons**: Rounded corners (8px), solid fills for primary, outlined for secondary
- **Cards**: Subtle shadow (0 4px 6px rgba(0,0,0,0.05)), rounded corners (12px)
- **Forms**: Clean inputs with focus states, proper validation styling
- **Navigation**: Sticky header with subtle backdrop blur

## Visual Effects & Animation

### Used Libraries
- **Anime.js**: Smooth micro-interactions and form transitions
- **Typed.js**: Hero headline typewriter effect
- **Splide.js**: Image carousels and testimonials
- **ECharts.js**: Data visualization for metrics and analytics
- **p5.js**: Subtle background particle effects
- **Splitting.js**: Text reveal animations
- **Matter.js**: Interactive warehouse visualizer

### Effect Implementation
- **Hero Background**: Subtle animated gradient with p5.js particles
- **Text Effects**: Typewriter animation for main headline using Typed.js
- **Scroll Animations**: Staggered reveal of content sections using Anime.js
- **Hover States**: 3D tilt effects on cards, color morphing on buttons
- **Form Transitions**: Smooth step transitions in multi-step forms

### Animation Principles
- **Duration**: 300-500ms for micro-interactions, 800ms for page transitions
- **Easing**: Cubic-bezier(0.4, 0, 0.2, 1) for smooth, natural motion
- **Stagger**: 100ms delays between grouped elements
- **Performance**: Hardware-accelerated transforms, 60fps target

## Imagery Style

### Hero Images
- **Style**: Professional photography with slight desaturation
- **Composition**: Wide shots of modern warehouse facilities
- **Treatment**: Subtle overlay for text readability
- **Resolution**: 4K for crisp display on all devices

### Service Icons
- **Style**: Outline icons with 2px stroke weight
- **Size**: 48px for primary services, 32px for secondary
- **Color**: Calibrated Blue for consistency

### Photography Guidelines
- **Lighting**: Bright, even lighting to convey cleanliness and efficiency
- **Color Temperature**: Slightly cool (5500K) for professional feel
- **Composition**: Clean, organized spaces that reflect operational excellence
- **People**: Diverse workforce in professional attire

## Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Mobile Optimizations
- **Typography**: Scaled down by 20% on mobile
- **Spacing**: Reduced vertical padding (40px sections)
- **Touch Targets**: Minimum 44px for interactive elements
- **Navigation**: Collapsible hamburger menu

## Accessibility Standards

### Color Contrast
- **Text on White**: Minimum 4.5:1 ratio
- **Interactive Elements**: Clear focus indicators
- **Status Colors**: Not relying solely on color for information

### Typography
- **Line Height**: 1.5 for body text, 1.2 for headers
- **Character Spacing**: Optimized for readability
- **Font Sizes**: Scalable with user preferences

This design system creates a cohesive, professional brand experience that builds trust with potential clients while showcasing Calibrate Network's technological capabilities and founder-focused approach.