# wirefly.dev

The documentation and showcase site of [Wirefly](https://github.com/wirefly-dev/wirefly), served at
**[wirefly.dev](https://wirefly.dev/)**. Built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/).

## Working on it

The site needs a checkout of Wirefly: the node reference is generated from its registry, and the Python
snippets shown on the site run against it. By default it is looked for next to this repository
(`../wirefly`); `WIREFLY_DIR` points elsewhere.

```bash
git clone https://github.com/wirefly-dev/wirefly ../wirefly
(cd ../wirefly/backend && uv sync)
npm install
npm run dev      # node reference, then the dev server
npm test         # the Python snippets (src/snippets) run against Wirefly
npm run build    # node reference, Astro, link and base-path checks
```

`scripts/captures.mjs` and `scripts/tutorial.mjs` retake the screenshots from a running Wirefly (see the
comments at their top).

## Branches

git flow, like Wirefly: `develop` documents Wirefly's `develop` and is built against it; `main` documents
the latest release, is built against it and deployed. At a Wirefly release, merge `develop` into `main`.

## License

[Apache 2.0](LICENSE), like Wirefly.
