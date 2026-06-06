# ============================================================
# MÜŞTEREK — çok aşamalı build (Astro static -> nginx)
# Deploy: restoran.demo.dijifa.com
# ============================================================

# 1) Build aşaması
FROM node:22-alpine AS build
WORKDIR /app

# Bağımlılıklar (katman önbelleği için önce manifest)
COPY package.json package-lock.json* ./
RUN npm ci || npm install

# Kaynak ve statik build
COPY . .
RUN npm run build

# 2) Servis aşaması — hafif nginx
FROM nginx:1.27-alpine AS runtime

# Varsayılan config'i kaldırıp kendi config'imizi koy
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Build çıktısını kopyala
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Basit sağlık kontrolü
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
