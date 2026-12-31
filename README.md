# LeetCode Profile Finder

A React + TypeScript + Vite app that looks up a LeetCode username and displays profile information, solved-problem statistics, contest information, badges, and activity.

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase Edge Functions (Deno)
- LeetCode GraphQL endpoint

## Run locally

1. Install Node.js (LTS).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

The Vite development proxy forwards `/api/leetcode-profile` to the Supabase Edge Function configured in `vite.config.ts`.

## Production deployment

The Vite development proxy is not included in the production build. The frontend therefore calls the Supabase Edge Function URL directly using `VITE_SUPABASE_FUNCTION_URL`.

Set this environment variable in your hosting provider:

```text
VITE_SUPABASE_FUNCTION_URL=https://YOUR_SUPABASE_PROJECT_REF.supabase.co/functions/v1/leetcode-profile
```

The current project configuration points to the Supabase project already referenced in `vite.config.ts`:

```text
https://rsddstwxairftsvegthi.supabase.co/functions/v1/leetcode-profile
```

If you deploy the included Edge Function to a different Supabase project, update this URL and the proxy target in `vite.config.ts` accordingly. The Edge Function is in `supabase/functions/leetcode-profile/`.

Build the frontend:

```bash
npm run build
```

The output is generated in `dist/`. Vercel can deploy this Vite project directly with the default build command `npm run build` and output directory `dist`.

## GitHub

Do not commit `node_modules/`, `dist/`, `.env`, or secrets. The `.gitignore` already excludes these common generated/local files.
