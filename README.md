# Spirit Nexus Monitor

Real-time anomaly (spirit) monitoring dashboard.

## Technologies

- Next.js 15 (App Router)
- React 19
- TypeScript
- TanStack Query
- Zod
- SCSS Modules
- Feature Sliced Design (FSD)

## Getting Started

### Local Development

```bash
bun install
bun run dev
```

### Docker

```bash
docker-compose up
```

## Project Structure

The project follows Feature Sliced Design architecture:

```
src/
├── app/          # Initialization, providers
├── widgets/      # Large blocks
├── features/     # User scenarios
├── entities/     # Business entities
└── shared/       # Reusable code
```
