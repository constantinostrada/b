# Contributing to b

First off, thank you for considering contributing to this project! 🎉

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if possible**
- **Include your environment details** (browser, OS, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List any alternative solutions you've considered**

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run the linter and formatter:
   ```bash
   npm run lint:fix
   npm run format
   ```
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Coding Standards

- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Write clean, readable code
- Ensure your code passes linting (`npm run lint`)
- Format your code with Prettier (`npm run format`)

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line

### JavaScript Style Guide

- Use ES6+ features
- Prefer `const` over `let`, avoid `var`
- Use arrow functions where appropriate
- Use template literals for string interpolation
- Use destructuring when it improves readability
- Follow the ESLint configuration

### CSS Style Guide

- Use CSS custom properties (variables)
- Follow BEM naming convention for classes
- Keep selectors simple and specific
- Use mobile-first approach for responsive design
- Group related properties together

## Development Process

1. **Setup**: Clone the repository and install dependencies
   ```bash
   git clone https://github.com/constantinostrada/b.git
   cd b
   npm install
   ```

2. **Develop**: Start the development server
   ```bash
   npm run dev
   ```

3. **Test**: Make sure everything works as expected

4. **Lint**: Check for code quality issues
   ```bash
   npm run lint
   ```

5. **Format**: Format your code
   ```bash
   npm run format
   ```

6. **Commit**: Commit your changes with a clear message

7. **Push**: Push to your fork and submit a pull request

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

Thank you for contributing! 🚀
