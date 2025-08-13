# Design Document

## Overview

Website portfolio neobrutalism untuk Erzam Bayu yang menampilkan profil profesional dengan desain visual yang bold dan striking. Website akan menggunakan prinsip-prinsip neobrutalism dengan warna kontras tinggi, typography yang kuat, dan elemen geometric yang sharp untuk menciptakan pengalaman visual yang memorable dan mencerminkan kreativitas dalam desain.

## Architecture

### Technology Stack
- **Frontend Framework:** HTML5, CSS3, JavaScript (Vanilla)
- **Build Tool:** Vite untuk development dan bundling
- **Deployment:** GitHub Pages (sesuai dengan GitHub.com/Erzambayu)
- **Responsive Framework:** CSS Grid dan Flexbox untuk layout
- **Icons:** Custom SVG icons dengan styling neobrutalism

### File Structure
```
/
├── index.html
├── css/
│   ├── main.css
│   ├── neobrutalism.css
│   └── responsive.css
├── js/
│   ├── main.js
│   └── animations.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

## Components and Interfaces

### 1. Header Component
- **Purpose:** Navigation dan branding utama
- **Elements:**
  - Logo/nama dengan typography bold
  - Navigation menu dengan hover effects
  - Mobile hamburger menu
- **Styling:** Fixed position dengan thick border bottom, high contrast colors

### 2. Hero Section
- **Purpose:** Introduction dan first impression
- **Elements:**
  - Large typography untuk nama
  - Subtitle/tagline
  - Call-to-action button dengan neobrutalism styling
  - Geometric background shapes
- **Styling:** Full viewport height, asymmetrical layout, bold colors

### 3. About Section
- **Purpose:** Professional summary dan personal branding
- **Elements:**
  - Profile photo dengan thick border frame
  - Bio text dengan readable typography
  - Key highlights dalam card format
- **Styling:** Two-column layout dengan geometric dividers

### 4. Skills Section
- **Purpose:** Technical competencies display
- **Elements:**
  - Skill cards dengan progress indicators
  - Technology icons dengan custom styling
  - Categorized skill groups
- **Styling:** Grid layout dengan thick borders, drop shadows

### 5. Portfolio Section
- **Purpose:** Project showcase
- **Elements:**
  - Project cards dengan hover effects
  - Modal/overlay untuk project details
  - Filter buttons untuk kategori
  - External links (GitHub, live demo)
- **Styling:** Masonry atau grid layout, bold card designs

### 6. Contact Section
- **Purpose:** Contact information dan form
- **Elements:**
  - Contact form dengan validation
  - Social media links
  - Email dan professional links
- **Styling:** Centered layout dengan prominent CTA buttons

### 7. Footer Component
- **Purpose:** Additional links dan copyright
- **Elements:**
  - Copyright information
  - Additional navigation links
  - Social media icons
- **Styling:** Minimal dengan consistent branding

## Data Models

### Project Data Structure
```javascript
{
  id: string,
  title: string,
  description: string,
  technologies: string[],
  imageUrl: string,
  githubUrl?: string,
  liveUrl?: string,
  category: 'web' | 'mobile' | 'design' | 'other',
  featured: boolean
}
```

### Skill Data Structure
```javascript
{
  name: string,
  category: 'frontend' | 'backend' | 'tools' | 'design',
  level: number, // 1-5
  icon: string
}
```

### Contact Form Data
```javascript
{
  name: string,
  email: string,
  subject: string,
  message: string
}
```

## Error Handling

### Form Validation
- **Client-side validation:** Real-time validation untuk contact form
- **Error display:** Inline error messages dengan neobrutalism styling
- **Success feedback:** Confirmation message dengan bold styling

### Image Loading
- **Lazy loading:** Untuk portfolio images
- **Fallback images:** Placeholder dengan geometric patterns
- **Error states:** Alternative content jika gambar gagal load

### Responsive Breakpoints
- **Mobile:** < 768px - Stack layout, simplified navigation
- **Tablet:** 768px - 1024px - Adjusted grid, touch-friendly elements
- **Desktop:** > 1024px - Full layout dengan optimal spacing

## Testing Strategy

### Cross-browser Testing
- **Modern browsers:** Chrome, Firefox, Safari, Edge
- **Mobile browsers:** iOS Safari, Chrome Mobile
- **Feature detection:** Fallbacks untuk CSS Grid dan modern features

### Performance Testing
- **Page load speed:** Target < 3 seconds
- **Image optimization:** WebP dengan fallbacks
- **CSS/JS minification:** Production builds

### Accessibility Testing
- **Keyboard navigation:** Tab order dan focus indicators
- **Screen readers:** Semantic HTML dan ARIA labels
- **Color contrast:** WCAG AA compliance meskipun dengan high contrast design
- **Mobile accessibility:** Touch target sizes minimum 44px

### Responsive Testing
- **Device testing:** Various screen sizes dan orientations
- **Touch interactions:** Hover states adaptation untuk mobile
- **Performance on mobile:** Optimized assets dan lazy loading

## Visual Design Specifications

### Color Palette
- **Primary:** #000000 (Black)
- **Secondary:** #FFFFFF (White)  
- **Accent 1:** #FF0000 (Bright Red)
- **Accent 2:** #FFFF00 (Bright Yellow)
- **Accent 3:** #00FF00 (Bright Green)

### Typography
- **Headings:** Bold, sans-serif fonts (Inter Black, Helvetica Bold)
- **Body text:** Medium weight untuk readability
- **Sizes:** Large scale ratio (1.5-2x) untuk hierarchy

### Layout Principles
- **Asymmetrical grids:** Broken grid layouts
- **Thick borders:** 4-8px borders pada elements
- **Drop shadows:** Hard shadows tanpa blur
- **Sharp corners:** No border radius kecuali untuk contrast
- **High contrast:** Maximum contrast antara elements

### Interactive Elements
- **Buttons:** Thick borders, bold text, strong hover states
- **Links:** Underlined dengan thick lines
- **Forms:** Bold input styling dengan clear focus states
- **Cards:** Elevated dengan hard shadows dan thick borders