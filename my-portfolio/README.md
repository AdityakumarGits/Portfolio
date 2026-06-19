# Aditya Kumar Portfolio

Premium dark-themed Software Engineer portfolio built with React, Vite, Tailwind CSS, Lucide React, and Framer Motion.

## Project Overview

This single-page portfolio presents Aditya Kumar's full-stack engineering work,
skills, and experience through an accessible responsive interface. It includes
filterable project case studies, animated navigation, a bundled PDF resume
preview, and an AJAX contact workflow that submits without opening a mail app.

The production architecture compiles the Vite application in a Node 20 Alpine
builder and serves only the generated static assets from Nginx Alpine. Nginx
provides SPA fallback routing, immutable asset caching, compression, security
headers, and container health checks.

## Tech Stack

- React 19 with Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Docker multi-stage build
- Nginx Alpine static production server

## Local Development

```bash
cp .env.example .env
npm install
npm run dev
```

Fill in the public `VITE_*` configuration in `.env` before starting Vite. Vite
embeds these values into the browser bundle, so they must never contain secrets.

## Environment Variables

Copy `.env.example` to `.env` and configure these public build-time values:

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Contact address displayed by the portfolio |
| `VITE_FORMSUBMIT_URL` | FormSubmit AJAX endpoint used by the contact form |
| `VITE_LINKEDIN_URL` | Public LinkedIn profile URL |
| `VITE_GITHUB_URL` | Public GitHub profile URL |

Local `.env` variants are ignored by Git. Because Vite embeds all `VITE_*`
values into client JavaScript, use them only for public configuration. Private
API keys must be handled by a server-side service or deployment secret.

Open the Vite URL shown in the terminal, usually `http://127.0.0.1:5173`.

## Production Build

```bash
npm run build
npm run preview
```

Vite writes optimized static assets to `dist/`.

## Docker Deployment

The Docker setup uses a multi-stage build:

1. `node:20-alpine` installs dependencies and builds the Vite app.
2. `nginx:1.27-alpine` serves only the generated `dist/` assets.

This keeps `node_modules`, source files, package caches, and build tooling out of the final runtime image.

### Build Image

```bash
docker build \
  --build-arg VITE_CONTACT_EMAIL="your_email@example.com" \
  --build-arg VITE_FORMSUBMIT_URL="https://formsubmit.co/ajax/your_email@example.com" \
  --build-arg VITE_LINKEDIN_URL="https://www.linkedin.com/in/your-profile" \
  --build-arg VITE_GITHUB_URL="https://github.com/your-username" \
  -t aditya-portfolio:1.0.0 .
```

### Run Container

```bash
docker run -d --name aditya-portfolio -p 3000:80 aditya-portfolio:1.0.0
```

Open:

```text
http://localhost:3000
```

### Verify Container

```bash
docker ps --filter "name=aditya-portfolio"
docker logs aditya-portfolio
docker inspect aditya-portfolio --format="{{.State.Status}}"
```

### Stop And Remove

```bash
docker stop aditya-portfolio
docker rm aditya-portfolio
```

## Configuration Files

- `Dockerfile`: multi-stage Node 20 Alpine build and Nginx Alpine runtime.
- `.dockerignore`: excludes local dependencies, caches, Git history, Docker metadata, and generated build output from the Docker context.
- `nginx.conf`: serves static assets, enables SPA route fallback, disables server tokens, applies security headers, and caches Vite hashed assets.

## Resume Asset

The resume preview modal imports:

```text
src/assets/Aditya_Kumar_Resume.pdf
```

Keep that filename stable unless you also update the import in `src/App.jsx`.
