# OctoFit Tracker Frontend

This React 19 presentation tier uses `react-router-dom` and connects to the backend API.

## Required environment variable

Define `VITE_CODESPACE_NAME` in `octofit-tracker/frontend/.env.local`.

Example:

```env
VITE_CODESPACE_NAME=upgraded-train-g4x65wgw7qw6h6pr
```

When set, the frontend builds API URLs as:

```text
https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/
```

If `VITE_CODESPACE_NAME` is unset, the app uses a safe fallback URL so it never tries to call `https://undefined-8000...`.

## Development

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```
