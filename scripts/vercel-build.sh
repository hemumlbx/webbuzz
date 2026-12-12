#!/bin/sh
# Production builds also push Convex functions when a Convex production deploy
# key is set in Vercel (CONVEX_DEPLOY_KEY). Previews use the deployed backend.
set -e
if [ "$VERCEL_ENV" = "production" ] && [ -n "$CONVEX_DEPLOY_KEY" ]; then
  npx convex deploy --cmd "npm run build"
else
  npm run build
fi
