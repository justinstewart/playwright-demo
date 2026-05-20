# Playwright Demo

The purpose of this repo is to play around with Playwright by writing a few test cases around the TodoMVC app.

## Test Scenarios

### Happy Path
This [test](./tests/happy-path.spec.ts) exercises a wide swath of functionality that I'd expect to use with the app. It lets me know that my primary intended workflow succeeds.

### Persistence
This [test](./tests/persistence.spec.ts) ensures that if I close a tab and reopen, that I haven't lost all of my work. It's important, b/c if I were a regular user, I would be incredibly frustrated with losing my work. It could even be considered part of the happy path, since it's incredibly common to clear browser tabs, but I've isolated it for better reporting and readability.

## Before Going to CI
This is ready to go to CI when:

- [ ] We can setup our own containerized or self-hosted version of the app. As is, if the playwright site goes down, we tank our CI pipeline.
- [ ] We've added coverage for other browsers and viewports we expect to be used.
