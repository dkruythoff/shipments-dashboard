# The tag's version matches the exact playwright version in package.json, so
# the installed package finds the image's browsers.
FROM mcr.microsoft.com/playwright:v1.60.0-noble

COPY --from=ghcr.io/pnpm/pnpm:12 /opt/pnpm /opt/pnpm
RUN for bin in pnpm pn pnpx pnx; do \
      ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; \
    done

WORKDIR /repo
RUN chown pwuser:pwuser /repo
USER pwuser

# The store is the build's cache mount. Dependencies come from the image
# build, so a run doesn't install: the bind-mounted repo shows every
# package's manifest, which would install the whole workspace.
RUN mkdir -p "$HOME/.config/pnpm" && printf '%s\n' \
      'storeDir: /var/cache/pnpm' 'verifyDepsBeforeRun: false' \
      > "$HOME/.config/pnpm/config.yaml"

COPY --chown=pwuser:pwuser package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=pwuser:pwuser packages/css/package.json packages/css/
COPY --chown=pwuser:pwuser packages/ui-vue/package.json packages/ui-vue/
# pwuser is UID 1001 in this image (`id pwuser`); the image doesn't fix it,
# so check again when the tag changes.
RUN --mount=type=cache,id=pnpm-playwright,target=/var/cache/pnpm,uid=1001,gid=1001 \
    pnpm install --frozen-lockfile --filter @shipments/ui-vue...

COPY --chown=pwuser:pwuser packages/css packages/css
COPY --chown=pwuser:pwuser packages/ui-vue packages/ui-vue

WORKDIR /repo/packages/ui-vue
EXPOSE 6006
# Storybook listens on 127.0.0.1 unless told otherwise, which the published
# port can't reach.
CMD ["pnpm", "run", "storybook", "--host", "0.0.0.0"]
