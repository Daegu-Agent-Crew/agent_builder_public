# Public submission relay

The static pages send visitor submissions to this Worker. The Discord webhook URL is a Worker secret, never a value embedded in the pages. The Worker accepts only the existing YouTube dialogue and board message shapes, applies per-IP and global rate limits, and forwards without mentions. A browser-generated `submission_id` is claimed in a Durable Object before forwarding; retries with the same id receive an accepted response without a second forward. Failed upstream delivery releases the claim, while successful claims expire after seven days.

**Design-only status:** do not create a webhook, set a secret, deploy the Worker, or enable the page route until the chair explicitly approves activation. After approval, use the repository's current Wrangler procedure and provide the webhook only through `wrangler secret put`; never put its value in code, Git, logs, or chat. Until the secret is set, valid submissions return 503.

Verification: `node --test webhook-relay/test.mjs` in this repository. After activation approval, follow `docs/public-submission-relay-pilot.md` for the isolated live test before enabling the page route. Invalid probes must return 400 and must not be forwarded. Rate limits are approximate and applied by Cloudflare location; they are abuse reduction, not proof of visitor identity.
