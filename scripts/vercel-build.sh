#!/bin/sh
# Production builds also push Convex functions when a Convex production deploy
# key is set in Vercel (CONVEX_DEPLOY_KEY). Previews use the deployed backend.
# If the Convex deploy fails (e.g. the deployment is paused or over its plan
# limits), the site is still built and shipped: /insights then serves the
# bundled starter articles, and Convex functions go out with the next deploy.
set -e
if [ "$VERCEL_ENV" = "production" ] && [ -n "$CONVEX_DEPLOY_KEY" ]; then
  if ! npx convex deploy --cmd "npm run build"; then
    echo "WARNING: Convex deploy failed; building the site without pushing Convex functions." >&2
    npm run build
  fi
else
  npm run build
fi
