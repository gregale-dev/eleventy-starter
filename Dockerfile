FROM node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --include=dev --ignore-scripts --no-audit --no-fund
COPY eleventy.config.js ./
COPY src/ src/
COPY test/ test/
RUN npm test

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /site/_site/ /srv/
EXPOSE 8080
