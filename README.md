# Portafolio Anderson

Personal portfolio website built with Next.js 14, featuring internationalization (i18n), dark/light theme support, and modern animations.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Internationalization**: next-intl
- **Theming**: next-themes
- **Icons**: Phosphor Icons
- **Testing**: Jest + React Testing Library

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── layout/       # Header, Footer
│   ├── sections/     # Page sections (Hero, About, etc.)
│   ├── shared/       # Shared/decorative components
│   └── ui/           # Reusable UI components
├── i18n/             # Internationalization config & messages
├── lib/              # Utilities and helpers
├── styles/           # Global styles
└── types/            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/kitsune-turing/portafolio_anderson.git

# Navigate to the project
cd portafolio_anderson

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Testing

```bash
# Run tests
npm test
```

## Features

- Responsive design
- Dark/Light theme toggle
- Multi-language support (i18n)
- Smooth animations with Framer Motion
- SEO optimized
- Accessible (a11y)

## License

MIT

## Author

Anderson Tobon
