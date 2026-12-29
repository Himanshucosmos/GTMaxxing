# Deploying GTMaxxing to Cloudflare Workers

GTMaxxing is built natively for **Cloudflare Workers** using `@opennextjs/cloudflare`, native **Cloudflare Workers KV** (`GTMAXXING_KV`), encrypted **Worker Secrets**, and a native **Cloudflare Cron Trigger** (`0 9 * * 1`, Monday 09:00 UTC) for weekly Knowledge Vault refreshes.

## 1. Create Your Cloudflare KV Namespace
Run this once inside the `gtmaxxing` folder:

```bash
npx wrangler login
npx wrangler kv namespace create GTMAXXING_KV
```

Copy the returned `id` and paste it into `wrangler.jsonc` in place of `REPLACE_WITH_YOUR_KV_NAMESPACE_ID`.

## 2. Set Production Secrets on Cloudflare
Never commit secrets to git. Store them securely in Cloudflare Workers:

```bash
npx wrangler secret put ADMIN_SECRET
npx wrangler secret put VAULT_PIN
npx wrangler secret put CRON_SECRET
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put NEWSLETTER_FROM_EMAIL
npx wrangler secret put NEXT_PUBLIC_SITE_URL
npx wrangler secret put DODO_PAYMENTS_API_KEY
npx wrangler secret put DODO_WEBHOOK_SECRET
npx wrangler secret put DODO_PRODUCT_WEEKLY_SPOTLIGHT
npx wrangler secret put DODO_PRODUCT_NEWSLETTER_ISSUE
npx wrangler secret put DODO_PRODUCT_TOOL_SPONSOR
```

Point your Dodo Payments webhook URL to:
`https://gtmaxxing.org/api/webhooks/dodo` (subscribe to `payment.succeeded`).

## 3. Build & Deploy to Cloudflare Workers

```bash
npm run cf:deploy
```

On the very first request to `/vault`, GTMaxxing automatically seeds all 49 credited GTM creator playbooks into your `GTMAXXING_KV` namespace with zero manual database setup.

## 4. Verify Live Storage Mode
Visit `https://your-domain.com/admin`, unlock with your `ADMIN_SECRET`, and confirm the header badge reads:
`Storage: CLOUDFLARE KV`
