# Brand Tokens — Agile Insurance Brokers

## Overview
This document defines the brand tokens extracted from the brand configuration and assets. These tokens are used consistently across the application for colors, typography, spacing, and other design elements.

## Color Palette

### Primary Colors
- **Primary:** `#73103E` (Deep Maroon) - Brand accents, call-to-action buttons, and highlights
- **Secondary:** `#110273` (Royal Blue) - Headings, buttons, and emphasis elements
- **Accent:** `#5246A6` (Indigo) - Secondary highlights and supporting elements

### Supporting Colors
- **Soft Purple:** `#8C84BF` - Subtle backgrounds, gradients, and borders
- **Light Gray:** `#F2F2F2` - Main backgrounds, whitespace, and contrast

### Neutral Colors
- **Foreground:** `#110273` (Royal Blue) - Primary text color
- **Background:** `#F2F2F2` (Light Gray) - Main background color
- **Muted:** `#F2F2F2` (Light Gray) - Subtle backgrounds and whitespace

### Semantic Colors
- **Destructive:** `#ef4444` - Error states and destructive actions
- **Ring:** `#73103E` (Deep Maroon) - Focus indicators and form elements

## Typography

### Font Families
- **Display:** Inter - Used for headings and large text
- **Body:** Inter - Used for body text and general content
- **Mono:** JetBrains Mono - Used for code and technical content

### Font Weights
- **Light:** 300
- **Regular:** 400
- **Medium:** 500
- **Semi-bold:** 600
- **Bold:** 700

## Spacing & Layout

### Border Radius
- **Base:** `1rem` - Default border radius
- **Buttons:** `1rem` - Button component border radius
- **Cards:** `1rem` - Card component border radius

### Shadows
- **Small:** `0 1px 2px rgba(0,0,0,0.05)` - Subtle shadows
- **Medium:** `0 4px 12px rgba(0,0,0,0.08)` - Card shadows
- **Large:** `0 10px 20px rgba(0,0,0,0.10)` - Modal shadows

## Usage Guidelines

### CSS Variables
```css
:root {
  --color-primary: #73103E;
  --color-secondary: #110273;
  --color-accent: #5246A6;
  --color-foreground: #110273;
  --color-background: #F2F2F2;
  --color-muted: #F2F2F2;
  --color-destructive: #ef4444;
  --color-ring: #73103E;
  
  --radius-base: 1rem;
  --radius-buttons: 1rem;
  --radius-cards: 1rem;
  
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 10px 20px rgba(0,0,0,0.10);
  
  --font-display: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### Tailwind Configuration
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#73103E',
        secondary: '#110273',
        accent: '#5246A6',
        // ... other colors
      },
      borderRadius: {
        base: '1rem',
        buttons: '1rem',
        cards: '1rem',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 12px rgba(0,0,0,0.08)',
        lg: '0 10px 20px rgba(0,0,0,0.10)',
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
}
```

## Accessibility Considerations

### Color Contrast
- All text colors meet WCAG AA contrast requirements
- Primary buttons have sufficient contrast against background
- Error states are clearly distinguishable

### Focus Indicators
- Ring color provides clear focus indicators
- Focus states are visible in both light and dark themes

## Implementation Notes

### Brand Assets
- **Logo:** Located at `brand/Logo.png`
- **Color Palette:** Reference image at `brand/colour_palette.png`
- **Configuration:** JSON file at `brand/brand.config.json`

### Integration Points
- CSS variables for global styling
- Tailwind theme for utility classes
- shadcn/ui theme for component library
- Component-specific token usage

## Future Considerations

### Dark Mode
- Consider dark mode variants for all colors
- Ensure accessibility in both themes
- Test contrast ratios in dark mode

### Brand Evolution
- Document any future brand changes
- Maintain token consistency across updates
- Version control for brand token changes
