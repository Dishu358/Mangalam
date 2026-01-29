# 🎨 Quick Color Reference

## Light Mode - "Groovy" Palette

| Purpose | Hex Code | HSL | Usage |
|---------|----------|-----|-------|
| Background | #F3DFCD | 28 50% 96% | Main page background |
| Foreground | Dark Brown | 30 15% 25% | Text color |
| Primary | #C1C39D | 62 20% 69% | Sage green - main brand color |
| Secondary | #F3B2A6 | 10 75% 80% | Light peach - secondary actions |
| Accent | #FAAF6F | 28 93% 71% | Warm orange - highlights |
| Muted | #BEC8D3 | 210 20% 78% | Light blue-gray - subtle elements |
| Border | #E1B9A1 | 28 40% 76% | Soft tan - borders and dividers |
| Lavender | #ACA0BD | 270 20% 69% | Additional accent |
| Coral | #E5A082 | 15 60% 70% | Additional accent |
| Yellow | #EDC483 | 42 70% 73% | Additional accent |

### Gradient
- Start: Sage Green (#C1C39D)
- Mid: Warm Orange (#FAAF6F)
- End: Light Peach (#F3B2A6)

---

## Dark Mode - "Burgundy" Palette

| Purpose | HSL | Visual | Usage |
|---------|-----|--------|-------|
| Background | 345 35% 15% | Deep burgundy | Main page background |
| Foreground | 28 50% 90% | Warm off-white | Text color |
| Primary | 350 60% 45% | Rich crimson | Main brand color |
| Secondary | 190 40% 25% | Deep teal | Secondary actions |
| Accent | 330 70% 50% | Vibrant magenta | Highlights & CTAs |
| Muted | 310 25% 35% | Muted purple | Subtle elements |
| Card | 345 30% 20% | Lighter burgundy | Card backgrounds |
| Border | 345 25% 28% | Burgundy border | Borders and dividers |
| Dark Teal | 190 40% 25% | Teal accent | Additional accent |
| Dark Purple | 310 25% 35% | Purple accent | Additional accent |
| Dark Wine | 345 45% 30% | Wine red | Additional accent |

### Gradient
- Start: Rich Crimson (350 60% 45%)
- Mid: Muted Purple (310 50% 45%)
- End: Vibrant Magenta (330 70% 50%)

---

## Usage in Code

### Using CSS Variables
```css
/* These work in both light and dark mode */
background-color: hsl(var(--background));
color: hsl(var(--foreground));
border-color: hsl(var(--border));
```

### Using Tailwind Classes
```tsx
<div className="bg-background text-foreground">
  <button className="bg-primary text-primary-foreground">
    Primary Button
  </button>
  <button className="bg-accent text-accent-foreground">
    Accent Button
  </button>
</div>
```

### Accessing Theme in JavaScript
```tsx
import { useTheme } from '@/context/ThemeContext';

function MyComponent() {
  const { theme } = useTheme();
  
  if (theme === 'dark') {
    // Dark mode specific logic
  }
}
```

---

## Color Psychology

### Light Mode (Groovy)
- **Sage Green**: Calming, natural, trustworthy
- **Warm Orange**: Energetic, friendly, inviting
- **Light Peach**: Soft, approachable, warm
- **Overall**: Creates a welcoming, comfortable shopping experience

### Dark Mode (Burgundy)
- **Deep Burgundy**: Luxurious, sophisticated, premium
- **Rich Crimson**: Bold, confident, powerful
- **Vibrant Magenta**: Modern, creative, eye-catching
- **Deep Teal**: Professional, balanced, trustworthy
- **Overall**: Creates an upscale, evening-friendly shopping experience

---

## Accessibility Notes

✅ **Contrast Ratios**: All text colors meet WCAG AA standards
✅ **Color Blindness**: Tested for deuteranopia and protanopia
✅ **Focus Indicators**: Visible in both themes
✅ **System Preference**: Respects user's OS dark mode setting
