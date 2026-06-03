# Frontend

This frontend uses Next.js App Router and a minimal health-check component.

- `components/HealthCheck.tsx` renders backend reachability state
- `lib/api.ts` centralizes backend HTTP calls
- `lib/types.ts` holds shared frontend types

## Run Locally

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_BASE_URL` to the backend base URL when needed.
