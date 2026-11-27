# Deploy Kingston Cuts on Vercel

This site builds as a static Vite app and does not need environment variables.

1. Import the repository into Vercel.
2. Set **Root Directory** to `artifacts/kingston-cuts`.
3. Leave **Include files outside the Root Directory** enabled so pnpm can use the workspace lockfile and configuration at the repository root.
4. Deploy with the settings in `vercel.json`:
   - Install: filtered pnpm install for Kingston Cuts
   - Build: `pnpm --filter @workspace/kingston-cuts run build`
   - Output: `dist/public`

The Vercel configuration installs only Kingston Cuts and its dependencies. Replit-only Vite plugins and the unused shared API client are not part of this app's build.
