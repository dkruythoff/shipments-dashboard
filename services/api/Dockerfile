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
COPY --chown=node:node services/api/package.json services/api/
COPY --chown=node:node packages/types/package.json packages/types/
RUN --mount=type=cache,id=pnpm,target=/var/cache/pnpm,uid=1000,gid=1000 \
    pnpm install --frozen-lockfile --filter @shipments/api...

COPY --chown=node:node services/api services/api
COPY --chown=node:node packages/types packages/types

WORKDIR /repo/services/api
EXPOSE 8000
CMD ["pnpm", "run", "dev"]
