# GitHub Pages Useful Tricks

## 1. Automatic Deployments with GitHub Actions

Instead of deploying raw files, you can build your project automatically
every time you push.

**Workflow:**

Push code → GitHub Action runs → Build site → Deploy to GitHub Pages

Example `.github/workflows/deploy.yml`:

``` yaml
name: Deploy Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Deploy to Pages
        uses: actions/deploy-pages@v4
```

Useful when using: - React - Vue - Svelte - Static site generators -
TypeScript builds

------------------------------------------------------------------------

## 2. Host JSON / Data APIs for Free

GitHub Pages can act like a free static API server.

Example repository structure:

    repo
     ├ index.html
     ├ data/
     │   └ collection.json

Fetch it in your site:

``` javascript
fetch("/data/collection.json")
  .then(r => r.json())
  .then(data => console.log(data));
```

Or access directly:

    https://productbuilder.github.io/timemap-collector/data/collection.json

Common uses: - Configuration files - Datasets - Tool registries - Public
app data

------------------------------------------------------------------------

## 3. Preview Environments for Every Branch

Create preview sites for pull requests or branches.

Main site:

    https://productbuilder.github.io/timemap-collector

Preview branch:

    https://productbuilder.github.io/timemap-collector/pr-preview

Benefits: - Test features before merging - Share preview links - Demo
experimental features

------------------------------------------------------------------------

## 4. Raw GitHub Data CDN (Bonus)

GitHub can act as a global CDN for files.

Example:

    https://raw.githubusercontent.com/productbuilder/timemap-collector/main/data/collection.json

Fetch it anywhere:

``` javascript
fetch("https://raw.githubusercontent.com/.../collection.json")
```

Useful for: - App configuration - Static datasets - Public APIs for
small tools

------------------------------------------------------------------------

## Why GitHub Pages Works Well for Tools

GitHub Pages is ideal for:

-   Documentation
-   Developer tools
-   Dashboards
-   Data visualizations
-   Small web apps
-   Landing pages
-   Portfolios

Advantages: - Free hosting - Automatic HTTPS - Simple deployment -
Version control - Custom domains - Reliable infrastructure
