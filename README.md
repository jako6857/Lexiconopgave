# Lexicon Online

A modern, responsive online dictionary built with React, connecting to the [dictionaryapi.dev](https://dictionaryapi.dev) API. Search for English words, view definitions, phonetics, examples, and explore synonyms and antonyms interactively.

## Features

### Core Features
- **Word Search** – Search for any English word in real-time via the Dictionary API
- **Phonetic Display** – View word pronunciation with IPA notation
- **Definitions & Examples** – Browse multiple definitions and usage examples per part of speech
- **Part-of-Speech Tabs** – Switch between different word categories (noun, verb, etc.)
- **Audio Pronunciation** – Click the speaker icon to hear how a word is pronounced
- **Responsive Design** – Fully mobile-friendly layout with desktop and mobile breakpoints

### Bonus Features ✨
- **Clickable Synonyms & Antonyms** – Click any synonym or antonym to instantly search for that word
- **Two-Column Layout** – Desktop view with results on left, search panel on right; collapses on mobile
- **Multiple Meanings** – Tabbed interface for exploring different word definitions

### Pages
- **Home** – Dictionary search and word lookup interface
- **About** – Information about the Lexicon project and philosophy
- **API Link** – Direct navigation to dictionaryapi.dev in a new window

## Technology Stack

- **Frontend:** React 18
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Fonts:** Marck Script (branding), Karma (headings), Karla (body)
- **Styling:** CSS Grid & Flexbox with responsive breakpoints
- **Color Palette:** Green (#57842A), grays, and neutral tones from design spec

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
git clone https://github.com/jako6857/Lexiconopgave.git
cd Lexiconopgave
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will run at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Outputs optimized build to the `dist/` directory.

### Linting

Check code quality:

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Header with navigation
│   ├── SearchForm.jsx      # Word search input and button
│   ├── SiteFooter.jsx      # Footer with contact info
│   └── WordCard.jsx        # Word details display with tabs
├── pages/
│   ├── HomePage.jsx        # Main dictionary search page
│   └── AboutPage.jsx       # About Lexicon information
├── App.jsx                 # Router and layout shell
├── App.css                 # Main application styles
├── index.css               # Global styles and typography
└── main.jsx                # React entry point
```

## How to Use

1. **On Home page**, enter a word in the search box and click "Search"
2. **View results** including definitions, phonetics, and examples
3. **Hear pronunciation** by clicking the speaker icon (if available)
4. **Explore related words** by clicking any synonym or antonym to search instantly
5. **Switch meanings** using the part-of-speech tabs above each definition
6. **Learn more** on the About page about Lexicon's mission and philosophy

## Design

The app follows a clean, dictionary-inspired layout based on the provided Figma design:

- **Header:** Lexiconline branding (Marck Script) with navigation (HOME, ABOUT, API)
- **Hero Banner:** Atmospheric image of open books in a library
- **Search Panel:** Green primary button (#57842A) with focused input styling
- **Word Results:** Multi-column layout (desktop) / single column (mobile)
- **Footer:** Three-column contact and attribution section

### Responsive Breakpoints
- **Desktop:** Two-column layout (result + sidebar search)
- **Tablet & Mobile:** Single column, stacked layout

## API Integration

The app fetches word data from [dictionaryapi.dev](https://dictionaryapi.dev):

- **Endpoint:** `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- **Response:** Includes definitions, phonetics, audio, synonyms, antonyms, and more

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Dark mode toggle
- Word history / favorites
- Language selection
- Offline support with service workers
- Advanced search filters

## License

This project is provided as-is for educational purposes.

## Credits

- **API:** [Dictionary API](https://dictionaryapi.dev)
- **Fonts:** [Google Fonts](https://fonts.google.com) (Marck Script, Karma, Karla)
- **Design:** Based on Lexicon Dictionary design brief
- **Hero Image:** [Unsplash](https://unsplash.com)

---

**Built by:** Jakob  
**Last Updated:** March 2026
