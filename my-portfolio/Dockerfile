# syntax=docker/dockerfile:1.7

############################
# Build Stage
############################
# Node 20 Alpine keeps dependency installation small while still matching
# the requested modern Vite build runtime.
FROM node:20-alpine AS builder

WORKDIR /app

# Copy only package manifests first so Docker can reuse npm install layers
# when application source changes but dependencies do not.
COPY package.json package-lock.json ./

# npm ci installs exactly from package-lock.json and avoids lockfile mutation.
# The BuildKit cache mount speeds up clean rebuilds without persisting npm's
# download cache in either image stage.
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

# Copy the remaining application source and build the Vite static output.
COPY . .

# Vite replaces VITE_* variables during compilation. These values are public
# browser configuration, not runtime secrets.
ARG VITE_CONTACT_EMAIL
ARG VITE_FORMSUBMIT_URL
ARG VITE_LINKEDIN_URL
ARG VITE_GITHUB_URL
ENV VITE_CONTACT_EMAIL=${VITE_CONTACT_EMAIL} \
    VITE_FORMSUBMIT_URL=${VITE_FORMSUBMIT_URL} \
    VITE_LINKEDIN_URL=${VITE_LINKEDIN_URL} \
    VITE_GITHUB_URL=${VITE_GITHUB_URL}

RUN npm run build

############################
# Production Stage
############################
# The final image contains only Nginx and built static assets. node_modules,
# source files, and build tooling stay behind in the build stage.
FROM nginx:1.27-alpine AS production

# Remove the default Nginx site and install the SPA-aware configuration.
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy Vite's production output into Nginx's static web root.
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# Alpine includes BusyBox wget, so this adds a tiny runtime health check with no
# extra packages or image bloat.
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

# Keep Nginx in the foreground so Docker can manage the process lifecycle.
CMD ["nginx", "-g", "daemon off;"]
