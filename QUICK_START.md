# Quick Start Guide

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the dev server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## What You'll See

- **36 curated links** across 8 categories
- **Mood filters** at the top: Curious, Calm, Playful, Inspired
- **Category filters** below moods
- **Link cards** with:
  - Category badge (color-coded)
  - Title and description
  - Mood indicators (with emoji)
  - Visitor count
  - "Go down the rabbit hole" button
  - +5 XP indicator
- **XP counter** in top right (starts at 340)
- **Submit button** to add new rabbit holes

## How It Works

### Filtering
- Click any mood or category to filter
- Click again to deselect
- Combine multiple filters
- Results update instantly

### Visiting Links
- Click "Go down the rabbit hole →"
- Link opens in a new tab
- Your XP increases by +5

### Submitting
- Click "+ Submit a Rabbit Hole"
- Fill in the form
- Get +15 XP when approved
- Form closes automatically

## Color Scheme

- **Dark Forest Greens**: Primary backgrounds
- **Warm Ambers**: Accent colors and CTA buttons
- **Off-white**: Text on dark backgrounds
- **Category Colors**: Different hue for each category

## Mobile Responsive

The entire interface is mobile-first and responsive:
- Stacked layout on small screens
- 2-column grid on tablets
- 3-column grid on desktop
- Touch-friendly buttons

## Data & Customization

### Adding New Links
Edit `src/data/rabbitHoles.js`:
```js
{
  id: 'unique-id',
  title: 'Website Name',
  description: 'What makes it interesting',
  url: 'https://example.com',
  category: 'Space', // or other categories
  moods: ['Curious', 'Inspired'], // array of applicable moods
  visitors: 5000, // fake number
}
```

### Changing Colors
Edit `tailwind.config.js` theme colors:
- `forest-*`: Dark greens
- `amber-warm-*`: Warm accent colors

### Adding Categories
1. Add to `categories` array in `rabbitHoles.js`
2. Add color mapping in `RabbitHoleCard.jsx` `getCategoryColor()` function
3. Add links with the new category

## Browser DevTools Tips

- Open DevTools to see responsive design at different breakpoints
- Use React DevTools to inspect component state
- Check Console for any errors

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy.

---

Enjoy exploring! 🚀
