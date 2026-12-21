# Builds the static site, then serves it with nginx on port 8080.
FROM node:20-alpine AS build
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# The build reads content from the API, and Docker can't tell when that content
# changes. Redeploy without the build cache to pick up CMS changes when the
# code is the same.
ARG PUBLIC_API_URL=https://api.jkdelara.com/v1
ENV PUBLIC_API_URL=$PUBLIC_API_URL
RUN npm run build

FROM nginx:1.28-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
