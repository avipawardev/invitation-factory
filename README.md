# Invitation Factory

Marathi-first invitation editor built with Next.js. Card editing, photo processing and PNG generation run in the browser.

## Local development

Use Node.js 24 and run `npm ci` followed by `npm run dev`.

## Production

Run `npm run build`, `npm run typecheck`, then `npm start`. Deploy render.yaml as a Node web service. Static hosting cannot verify payments.

Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local or Render Environment. Never expose the secret to browser code. Use a test key pair first with automatic capture enabled. Verify success, dismissal, retry and a ₹21 payment in the Razorpay dashboard before switching to live keys. Missing credentials disable checkout.

₹21 unlocks editing, PNG, sharing and applicable video controls per template. Unpaid samples have a watermark. The browser stores the signed order reference locally for retries. Keep the same browser and template to recover access. Order verification reads captured payments directly from Razorpay. Editing and rendering are client-side, so this gates the UI only. For enforced content protection move final rendering to a server with authenticated entitlements.

Render uses a static frontend and a separate Node service named invitation-factory-checkout. Set both Razorpay keys only on the Node service. For a different frontend domain update the allowed origin in app/api/payment/route.ts. Set NEXT_PUBLIC_PAYMENT_ORIGIN on the static site to the Node service origin.
