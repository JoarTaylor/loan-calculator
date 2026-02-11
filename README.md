### What did you spend time on and what did you choose not to do?

- I chose to spend most of the time validating the fields in a manner that makes sense for the app.
  - It was convenient to use zod to chain this validation.
  - I also chose to spend a bit more time on abstracting out the endpoints, hooks etc. I think this reflects the most how i have worked in the past.
- I chose not to focus too heavily on design.
  - For example, the info card has a hard-coded `min-height` to fit the largest variant so it doesn’t shift too much when the state changes.
  - Also the copy for the errors etc are not heavily thought through
  - I used shadcn components for faster implementation

### Did you use AI, and if so, how did you use it?

- I used chat-gpt to start with the test file.
- I also used chat-gpt to flatten out the types I copied from the Swagger documentation.

### How to run your app locally

- run `nvm use` to have node 22 according to .nvmrc

```bash
npm i
npm run dev
```

### How to run tests

```bash
npm run test
```
