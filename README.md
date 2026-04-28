# Toolbox

A collection of handy client-side web tools for daily use. Built with a Mozilla Protocol-inspired design, deployed via GitHub Actions to GitHub Pages.

🔗 **Live Demo**: `https://<your-username>.github.io/toolbox/`

## Features

- 🔒 **Privacy First**: All processing happens in your browser - no data sent to servers
- ⚡ **Lightning Fast**: No loading times, instant results
- 📱 **Responsive**: Works on desktop, tablet, and mobile
- 🌐 **Always Available**: Works offline once loaded
- 🎨 **Clean Design**: Mozilla Protocol-inspired UI

## Available Tools

### URL Decoder
Encode and decode URLs and URI components:
- Decode percent-encoded URLs
- Encode URLs for safe transmission
- Support for both full URI and URI component encoding
- Character count and error handling
- One-click copy to clipboard
- Quick examples for testing

## Architecture

```
toolbox/
├── .github/workflows/
│   └── deploy.yml          # GitHub Actions deployment
├── src/
│   ├── index.html          # Main SPA entry
│   ├── styles/
│   │   ├── main.css        # Design system & variables
│   │   └── components/     # Component styles
│   │       ├── button.css
│   │       ├── card.css
│   │       ├── forms.css
│   │       └── navigation.css
│   ├── scripts/
│   │   ├── app.js          # Main app & router
│   │   └── tools/
│   │       └── url-decoder.js
│   └── assets/
└── public/
    └── favicon.svg
```

## Tech Stack

- **Pure HTML/CSS/JS**: No build step, no dependencies
- **Inter Font**: From Google Fonts
- **GitHub Pages**: Free hosting
- **GitHub Actions**: Automated deployment

## Design System

Based on [Mozilla Protocol](https://protocol.mozilla.org/):

### Colors
- Primary: `#0060df` (Mozilla Blue)
- Background: `#fafafa`
- Text: `#161616`
- Accents: Greens, Aquas, Pinks from Mozilla palette

### Typography
- Font: Inter (weights 400, 500, 600, 700)
- Clean, modern hierarchy

## Development

### Local Development

Simply open `src/index.html` in your browser:

```bash
cd src
python -m http.server 8000
# or
npx serve .
```

### Adding New Tools

1. Create a new file in `src/scripts/tools/`
2. Add styles to appropriate CSS files
3. Add navigation link in `index.html`
4. Add tool view section in `index.html`
5. Initialize tool in `app.js`

Example tool structure:

```javascript
// scripts/tools/my-tool.js
(function() {
  'use strict';

  function init() {
    // Bind events, initialize state
  }

  window.MyTool = { init };
})();
```

## Deployment

The site deploys automatically via GitHub Actions:

1. Push to `main` branch
2. GitHub Actions uploads `src/` to GitHub Pages
3. Site updates within minutes

### Setup

1. Enable GitHub Pages in repo settings
2. Set source to "GitHub Actions"
3. Push to main - deployment happens automatically

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## Future Tools (Planned)

- [ ] Base64 Encoder/Decoder
- [ ] JSON Formatter/Validator
- [ ] JWT Debugger
- [ ] Password Generator
- [ ] Color Converter
- [ ] Unit Converter
- [ ] Text Diff
- [ ] Regex Tester

## License

MIT License - feel free to use this as a template for your own toolbox!

## Credits

- Design inspired by [Mozilla Protocol](https://protocol.mozilla.org/)
- Icons from [Feather Icons](https://feathericons.com/)
- Font: [Inter](https://rsms.me/inter/)
