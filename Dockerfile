FROM node:22-alpine
WORKDIR /srv
ARG APP_VERSION=local
ARG APP_COMMIT=local
ENV APP_VERSION=$APP_VERSION APP_COMMIT=$APP_COMMIT
COPY package.json ./
COPY app ./app
USER node
EXPOSE 3000
HEALTHCHECK --interval=5s --timeout=3s --retries=5 CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "app/server.js"]
