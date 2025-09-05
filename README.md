# Mini

A minimal theme built for personal pages and resume prints.

## 🚀 Tech Stack

- **[Astro](https://astro.build)** - The all-in-one web framework for building fast, content-focused websites
- **[TailwindCSS](https://tailwindcss.com)** - Utility-first CSS framework for rapid UI development
- **[TypeScript](https://typescriptlang.org)** - Type-safe JavaScript development
- **[Bun](https://bun.sh)** - Fast JavaScript runtime and package manager

## 📁 Project Structure

```
src/
├── layouts/
│   └── main.astro          # Main layout component
├── pages/                  # File-based routing
│   ├── index.md           # Homepage
│   ├── test.md            # Testing page
└── styles/
    └── main.css           # Global styles
```

## 🛠️ Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or Node.js 18+
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mini
```

2. Install dependencies:
```bash
bun install
```

3. Start the development server:
```bash
bun run dev
```

4. Open [http://localhost:4321](http://localhost:4321) in your browser

## 📜 Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build locally
- `bun run astro` - Run Astro CLI commands

## 🚀 Deployment

Build the project for production:

```bash
bun run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).