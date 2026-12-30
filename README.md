# Invitation Factory

Marathi-first invitation editor built with Next.js. Card editing, photo processing and PNG generation run in the browser.

## Local development

Use Node.js 24 and run `npm ci` followed by `npm run dev`.

## Production

Run `npm run build`, `npm run typecheck`, then `npm start`. Deploy render.yaml as a Node web service. Static hosting cannot verify payments.

Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local or Render Environment. Never expose the secret to browser code. Use a test key pair first with automatic capture enabled. Verify success, dismissal, retry and a ₹21 payment in the Razorpay dashboard before switching to live keys. Missing credentials disable checkout.

₹21 covers one final invitation. Drafts are watermarked. Confirming the final export stores a SHA-256 fingerprint of the PNG in Razorpay order notes. A failed response can be retried with identical bytes. The browser offers one PNG download from the resulting in-memory copy. Save it before leaving. Sharing and video use that same copy. No names or images are sent to the checkout service.

Keep checkout on a single Node process. The per-order guard does not serialize overlapping deploys or multiple replicas. Use an atomic unique order claim in a durable database before scaling. The browser still renders locally, so this does not protect against modified clients. Verify order notes updates with test keys before live use. Run node tests/payment.mjs for mocked payment tests.

Render uses a static frontend and a separate Node service named invitation-factory-checkout. Set both Razorpay keys only on the Node service. For a different frontend domain update the allowed origin in app/api/payment/route.ts. Set NEXT_PUBLIC_PAYMENT_ORIGIN on the static site to the Node service origin.
