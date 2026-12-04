# AgWeather Website

This is the code to build the MSU AgWeather website for Dr. Jeff Andresen, MSU
Geography, Environment, and Spatial Sciences.  It is designed based on MSU web 
branding and accessibility standards (to the best of our ability)

This code will 'build' a website in the `/build` folder.   See below for how to
build and deploy it, but the end product is https://github.com/enviroweather/agweather-build

### Production publication

The `production` branch is built in GitHub Actions. A push to that branch installs
the locked dependencies with pnpm, runs `pnpm run build`, and publishes the
contents of the generated `build/` directory to the root of the
`enviroweather/agweather-build` repository's `main` branch.

`build/` remains generated output and is ignored by this source repository. It
is not committed here; the publication workflow creates the directory in its
runner and pushes only that directory's contents to `agweather-build`.

## Tech

This is a javascript site, using [Svelte.js](https://svelte.dev/) that can build a mostly static website.  This source code can be built before deployment. 

- We use [`pnpm`](https://pnpm.io/) instead of npm to manage this node package, but `npm` should work ok.  project has a 'lockfile' describing which 
- [Svelte.js](https://svelte.dev/) 5.5 and SvelteKit 2.5.7
- Theme built with Daisy UI components, which are based on Tailwind CSS
- Font is 


### Getting stated

0. requires Node.js for building only (not for deploy) and PHP for forecast functionality
    -  Install pnpm and node if necessary.  <br\>
   This was developed with `node` v22.17
   - Install PHP, it was tested with 8.2
1. install things: `pnpm i --frozen-lockfile`  this will use the versions here
    - if you are developing and need update package, just use `pnpm -i` but check the

2. try building:  `pnpm run build` will update files in the `/build` folder

### real testing/preview

The site uses PHP , but npm does not.  There may be an easier way to do this, but
this works.  This is written fro MacOS/Linux.  Help writing these for windows is
requested!

0. Build if you need to
1. start a php server that looks at the build folder (Mac/Linux), and put it on the background: 
   `php -S localhost:9000 -t build&`   
2. open a browser on https://localhost:9000 to see the site and forecasts pages
3. Edit stuff and save
4. rebuild `pnpm run build`
5. review in the browser.  

Note PHP is only needed for the 'forecasts' page.  If you want to edit and 
preview all the other pages simply, you can just do `pnpm run dev` to get
hot reload, etc or `pnpm run preview`  to preview the built version (requires
rebuild to see changes) but these `pnpm` commands won't run PHP stuff. 

### Automated testing

Automated tests use two layers:

- **Unit tests** use Vitest for TypeScript and utility code in `src/**/*.spec.ts`.
- **End-to-end tests** use Playwright to test the generated website in Chromium. Playwright builds the SvelteKit site, starts PHP's development server against `build/`, waits for the site to be available, and stops the server when the tests finish. This closely matches deployment on a PHP-only web server.

The forecast test uses a deterministic mock response so normal E2E runs do not depend on the external MAWN forecast service being available. The PHP forecast proxy remains part of the development and manual integration-test workflow.

Install the Playwright browser once:

```sh
pnpm run test:e2e:install
```

Run the test suites:

```sh
pnpm run test:unit          # Run Vitest unit tests in watch mode
pnpm run test:unit -- --run # Run Vitest once
pnpm run test:e2e           # Build and test the static site through PHP
pnpm run test:e2e:headed    # Run browser tests with a visible browser
pnpm run test:e2e:ui        # Open Playwright's interactive test UI
pnpm test                   # Run unit tests once, followed by E2E tests
```

### Accessibility testing

All prerendered page routes are checked with [`@axe-core/playwright`](https://github.com/dequelabs/axe-core-npm). The checks cover automated WCAG 2.0, 2.1, and 2.2 A/AA rules, including color contrast, document structure, accessible names, and form labeling.

Run only the accessibility audits with:

```sh
pnpm run test:e2e:a11y
```

Accessibility checks are also included in `pnpm run test:e2e` and `pnpm test`. Automated scans are useful regression tests but do not replace manual testing with keyboard navigation, screen readers, zoom, focus-order review, and different viewport sizes.


