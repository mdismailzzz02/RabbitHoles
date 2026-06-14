# NeverBored - Rabbit Holes Tab

A wellbeing-focused web component for exploring curated interesting websites and internet destinations.

## Features

✨ **Interactive Filtering**
- Filter by mood (Curious, Calm, Playful, Inspired)
- Filter by category (Space, Nature, Science, Art, Music, History, Brain Teasers, Weird & Wonderful)
- Real-time filtering with no page reload

🎯 **Engagement Mechanics**
- Earn +5 XP for visiting each link
- Earn +15 XP for submitting approved rabbit holes
- Track XP balance in the header
- Realistic visitor counts for each destination

🎨 **Design**
- Warm, organic aesthetic with dark forest greens and warm ambers
- Serif typography for titles (Crimson Text)
- Handcrafted exploration journal feel
- Mobile-first responsive design
- No generic AI aesthetics

🔗 **Real Destinations**
- 36 curated websites across 8 categories
- Each link opens in a new tab
- Includes mood mappings for each destination

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

```bash
cd /Users/user/Downloads/NeverBored
npm install
```

### Development

```bash
npm run dev
```

The app will start at `http://localhost:5173`

### Build

```bash
npm run build
```

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **PostCSS** - CSS processing

## Project Structure

```
NeverBored/
├── src/
│   ├── components/
│   │   ├── RabbitHoles.jsx      # Main component
│   │   ├── RabbitHoleCard.jsx   # Individual link cards
│   │   └── SubmitForm.jsx       # Submission form
│   ├── data/
│   │   └── rabbitHoles.js       # Data and categories
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind imports
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Features in Detail

### Mood Filters
- **Curious**: Discovery-focused destinations (NASA, timelines, knowledge)
- **Calm**: Peaceful, meditative experiences (live cams, nature, do nothing)
- **Playful**: Interactive, fun experiences (games, sounds, weird sites)
- **Inspired**: Creative and artistic destinations

### Categories
- **Space**: Astronomy and space exploration
- **Nature**: Wildlife, natural phenomena, earth views
- **Science**: Interactive learning and data visualization
- **Art**: Museums, generative art, visual culture
- **Music**: Music creation and exploration
- **History**: Historical timelines, letters, maps
- **Brain Teasers**: Puzzles and logic challenges
- **Weird & Wonderful**: Unique and surreal experiences

### Submit Feature
Users can submit new rabbit holes by:
1. Clicking "Submit a Rabbit Hole"
2. Entering URL, title, description, and category
3. Earning +15 XP upon approval

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- `forest-*`: Primary dark colors
- `amber-warm-*`: Accent warm colors

### Links
Add or modify links in `src/data/rabbitHoles.js`

### Moods & Categories
Update the arrays in `src/data/rabbitHoles.js` to add new moods or categories

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

Part of the NeverBored wellbeing platform.
