# Public submission relay

The static pages send visitor submissions to this Worker. The Discord webhook URL is a Worker secret, never a value embedded in the pages. The Worker accepts only the existing YouTube dialogue and board message shapes, applies per-IP and global rate limits, and forwards without mentions.

Deployment: `node ~/.npm-global/lib/node_modules/wrangler/bin/wrangler.js deploy --config agent_builder_public/webhook-relay/wrangler.toml` from the workspace root (where Cloudflare credentials are loaded). Set `DISCORD_WEBHOOK_URL` with `wrangler secret put` using the same config; do not put its value in code, Git, or chat. Until the secret is set, valid submissions return 503.

Verification: `node --test webhook-relay/test.mjs` in this repository, then send one legitimate test submission and confirm its Discord receipt before publishing the static-page changes. Invalid probes must return 400 and must not be forwarded. Rate limits are approximate and applied by Cloudflare location; they are abuse reduction, not proof of visitor identity.
