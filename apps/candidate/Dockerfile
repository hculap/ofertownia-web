# Obraz serwisu dla kandydatów. Budowanie z katalogu głównego repozytorium:
#   docker build -f apps/candidate/Dockerfile -t ofertownia-candidate-web:local .

ARG NODE_IMAGE=node:22-alpine
ARG TURBO_VERSION=2.11.13

FROM ${NODE_IMAGE} AS base
ENV NEXT_TELEMETRY_DISABLED=1 \
    PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH
RUN corepack enable pnpm
WORKDIR /repo

# Tylko pliki potrzebne tej aplikacji: package.json-y i lockfile osobno, żeby instalacja była w cache.
FROM base AS prune
ARG TURBO_VERSION
RUN npm install --global turbo@${TURBO_VERSION}
COPY . .
RUN turbo prune @ofertownia/candidate --docker

FROM base AS build
COPY --from=prune /repo/out/json/ ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm install --frozen-lockfile
COPY --from=prune /repo/out/full/ ./
RUN pnpm --filter @ofertownia/candidate build

FROM ${NODE_IMAGE} AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /repo/apps/candidate/.next/standalone ./
COPY --from=build --chown=node:node /repo/apps/candidate/.next/static ./apps/candidate/.next/static
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD wget -qO- "http://127.0.0.1:3000/api/health" > /dev/null || exit 1
CMD ["node", "apps/candidate/server.js"]
