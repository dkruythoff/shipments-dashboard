FROM node:26-alpine

COPY --from=ghcr.io/pnpm/pnpm:12-alpine /opt/pnpm /opt/pnpm
RUN for bin in pnpm pn pnpx pnx; do \
      ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; \
    done

WORKDIR /repo
RUN chown node:node /repo
USER node

# The store is the build's cache mount. Dependencies come from the image
# build, so a run doesn't install: the bind-mounted repo shows every
# package's manifest, which would install the whole workspace.
RUN mkdir -p "$HOME/.config/pnpm" && printf '%s\n' \
      'storeDir: /var/cache/pnpm' 'verifyDepsBeforeRun: false' \
      > "$HOME/.config/pnpm/config.yaml"

COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=node:node services/app-vue/package.json services/app-vue/
COPY --chown=node:node packages/css/package.json packages/css/
COPY --chown=node:node packages/types/package.json packages/types/
COPY --chown=node:node packages/ui-vue/package.json packages/ui-vue/
RUN --mount=type=cache,id=pnpm,target=/var/cache/pnpm,uid=1000,gid=1000 \
    pnpm install --frozen-lockfile --filter @shipments/app-vue...

COPY --chown=node:node services/app-vue services/app-vue
COPY --chown=node:node packages packages

WORKDIR /repo/services/app-vue
EXPOSE 5173
CMD ["pnpm", "run", "dev"]
