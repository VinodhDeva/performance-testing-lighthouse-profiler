# React Vite Performance App

A React application built with Vite that demonstrates modern React best practices while providing comprehensive performance testing capabilities.

## Features

- **Modern Stack**: React 18, Vite 5, TypeScript, React Router 6
- **Performance Monitoring**: Lighthouse CI integration and React Profiler
- **Code Quality**: ESLint with React plugins and TypeScript support
- **Optimized Build**: Code splitting, lazy loading, and tree shaking
- **Accessibility**: WCAG compliant components with ARIA support

## Prerequisites

- Node.js 18 or later
- npm 9 or later

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## Available Scripts

### Development
- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Testing
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:lighthouse` - Run Lighthouse performance audits
- `npm run test:all` - Run all tests

## Project Structure

```
react-vite-performance-app/
├── src/
│   ├── components/     # Reusable React components
│   ├── pages/          # Page components for routing
│   ├── data/           # Static JSON data files
│   ├── utils/          # Utility functions and helpers
│   ├── App.tsx         # Main application component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── tests/
│   └── lighthouse/     # Lighthouse configuration
├── public/             # Static assets
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── .eslintrc.cjs       # ESLint configuration
```

## Performance Testing

### Running Lighthouse Audits

1. Build the production version:
```bash
npm run build
```

2. Run Lighthouse CI:
```bash
npm run test:lighthouse
```

### Performance Benchmarks

Target metrics for production builds:
- First Contentful Paint (FCP): < 2.0s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.5s
- Cumulative Layout Shift (CLS): < 0.1
- Initial bundle size: < 200KB (gzipped)

### Using React Profiler

React Profiler integration will be added in subsequent tasks to track component rendering performance.

## Technology Stack

- **Build Tool**: Vite 5.x
- **Framework**: React 18.x
- **Routing**: React Router 6.x
- **Type Safety**: TypeScript with strict mode
- **Code Quality**: ESLint with React and TypeScript plugins
- **Performance Testing**: Lighthouse CI

## Development Guidelines

- Follow React best practices and hooks patterns
- Use TypeScript for type safety
- Write accessible components with ARIA labels
- Optimize for performance (code splitting, lazy loading)
- Run linting before committing: `npm run lint`

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

MIT
