# b

A clean and minimal HTML, CSS, and JavaScript project boilerplate.

## Description

This is a production-ready boilerplate for building web applications with vanilla HTML, CSS, and JavaScript. It includes proper project structure, linting, formatting, and development tools.

## Features

- 📦 Clean project structure
- 🎨 Modern CSS with custom properties
- ⚡ Vanilla JavaScript (ES6+)
- 🔍 ESLint for JavaScript linting
- 💅 Stylelint for CSS linting
- ✨ Prettier for code formatting
- 🚀 Development server ready

## Project Structure

```
.
├── src/
│   ├── css/
│   │   ├── main.css
│   │   ├── variables.css
│   │   └── reset.css
│   ├── js/
│   │   ├── app.js
│   │   └── utils.js
│   └── assets/
│       └── images/
├── index.html
├── package.json
├── .gitignore
├── .eslintrc.json
├── .stylelintrc.json
├── .prettierrc
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/constantinostrada/b.git
cd b
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

Alternatively, use the simple server:
```bash
npm start
```

## Scripts

- `npm start` - Start a simple static server
- `npm run dev` - Start development server with live reload
- `npm run lint:js` - Lint JavaScript files
- `npm run lint:css` - Lint CSS files
- `npm run format` - Format all files with Prettier
- `npm run format:check` - Check if files are formatted correctly

## Code Style

This project uses:
- **ESLint** for JavaScript linting
- **Stylelint** for CSS linting
- **Prettier** for consistent code formatting

Run linting before committing:
```bash
npm run lint:js
npm run lint:css
npm run format:check
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with vanilla web technologies
- Following modern web development best practices
