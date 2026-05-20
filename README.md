# Playwright Demo

The purpose of this repo is to play around with Playwright by writing a few test cases around the TodoMVC app.

## Setup

```
npm init playwright@latest
npx playwright install
npm install
npx playwright test
```

## Test Scenarios

### Happy Path
This [test](./tests/happy-path.spec.ts) exercises a wide swath of functionality that I'd expect to use with the app. It lets me know that my primary intended workflow succeeds.

### Persistence
This [test](./tests/persistence.spec.ts) ensures that if I close a tab and reopen, that I haven't lost all of my work. It's important, b/c if I were a regular user, I would be incredibly frustrated with losing my work. It could even be considered part of the happy path, since it's incredibly common to clear browser tabs, but I've isolated it for better reporting and readability.

### Pluralization
This [test](./tests/pluralization.spec.ts) tests zero items and one item to ensure that the UI reports item counts properly. Not display counts correctly shows a lack of polish and loses credibility for the product.

### Empty Add
This [test](./tests/empty-add.spec.ts) shows that we can't accidentally add a bunch of 

### Empty Delete
This [test](./tests/empty-delete.spec.ts) ensures that if we remove all text from a todo and press enter, that it is completely deleted from the todo list. This is a key user experience for those that rely on keyboard over mouse.

## Before Going to CI
This is ready to go to CI when:

- [ ] We've added a GitHub Actions workflow or equivalent CI solution that runs our tests on ready-to-review PRs and commits to the main branch. We should ensure that we can run our tests locally with whatever image is being used in CI.
- [ ] We setup our own containerized or self-hosted version of the app. As is, if the playwright site goes down, we tank our CI pipeline.
- [ ] We've added coverage for other browsers and viewports we expect to be used with our app. Currently, we only use Chromium.
