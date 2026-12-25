# e2e: a stopped run cancels its own cleanup

When `--max-duration`, `--max-failures`, or Ctrl-C stops a run, the hooks and fixture teardowns still start, but every e2e call in them fails with `CANCELLED` at once.

- `tests/order.e2e.ts` creates an order in `beforeEach` and deletes it in `afterEach` with `request.delete`
- `tests/tenant.e2e.ts` has a worker fixture that waits with `expect.poll` in its teardown, and a test that fails

## Run

```sh
npm install
npm run server
```

In a second terminal:

```sh
npx e2e run tests/order.e2e.ts
npx e2e run tests/order.e2e.ts --max-duration 5000
npx e2e run tests/tenant.e2e.ts
npx e2e run tests/tenant.e2e.ts --max-failures 1
```

## Actual (e2e 0.26.1, @e2e-dev/web 0.17.2)

| Command | Exit code | What happens |
| --- | --- | --- |
| `order` | 0 | the server logs `POST`, then `DELETE` |
| `order --max-duration 5000` | 1 | the server logs only `POST`; the trace says `DELETE /order cancelled` in `afterEach` |
| `tenant` | 1 | prints `tenant deleted` |
| `tenant --max-failures 1` | 3 | `infrastructure error CANCELLED (cleanup)`; `tenant deleted` is never printed |

## Expected

The cleanup finishes within `cleanupTimeout`, as it does after a test timeout, and `--max-failures` exits 1, the failure's own code.

On main, move `app` into the engine first: `engine: web({ app: { url: ... } })`.
