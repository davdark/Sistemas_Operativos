# ──────────────────────────────────────────────────────────────────────
# Stage 1 — Build the Vite frontend
# ──────────────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ──────────────────────────────────────────────────────────────────────
# Stage 2 — Production API server
# ──────────────────────────────────────────────────────────────────────
FROM node:20-alpine AS api

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src/ ./src/
COPY tsconfig.json ./

EXPOSE 3000
CMD ["npx", "tsx", "src/infrastructure/http/server.ts"]

# ──────────────────────────────────────────────────────────────────────
# Stage 3 — Nginx serves frontend + static assets
# ──────────────────────────────────────────────────────────────────────
FROM nginx:1.25-alpine AS frontend

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built frontend
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy portrait assets into the same root
COPY public/assets /usr/share/nginx/html/assets

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
