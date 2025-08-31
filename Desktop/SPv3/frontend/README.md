# SafePsy Landing Page

A modern, responsive landing page for SafePsy - a privacy-first online therapy platform. Built with React.js and modern CSS.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, minimalist design with smooth animations
- **Interactive Elements**: Functional email signup form
- **Accessible**: Built with accessibility best practices
- **Performance Optimized**: Fast loading with optimized assets

## Sections

1. **Header**: Logo, company name, and tagline
2. **Hero**: Main headline with illustration showing online therapy concept
3. **Waitlist CTA**: Email signup form with purple background
4. **Core Values**: Centered slogan highlighting company values
5. **Footer**: Contact information and social links

## Technologies Used

- React.js 18
- CSS3 with Flexbox and Grid
- Inter font family
- SVG icons

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd safepsy-landing
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## Project Structure

```
src/
├── components/
│   ├── Header.js
│   ├── Header.css
│   ├── Hero.js
│   ├── Hero.css
│   ├── WaitlistCTA.js
│   ├── WaitlistCTA.css
│   ├── CoreValues.js
│   ├── CoreValues.css
│   ├── Footer.js
│   └── Footer.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## Customization

- **Colors**: Update CSS custom properties in `src/App.css`
- **Content**: Modify text content in component files
- **Styling**: Adjust styles in individual component CSS files
- **Functionality**: Add new features by extending React components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.
