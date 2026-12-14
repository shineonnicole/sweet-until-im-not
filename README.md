# Sweet Until I'm Not — Landing Page

A responsive, static landing page for the *Sweet Until I'm Not: Women's Self-Defense Handbook*. Built for GitHub Pages, with no framework or paid hosting required.

## Included

- `index.html` — marketing landing page and book previews
- `checkout.html` — transparent prelaunch checkout placeholder (does not take payments)
- `styles.css` — all page styles and responsive layout
- `js/config.js` — the single place to connect your payment URL
- `js/main.js` — sample-page lightbox, carousel, CTA links
- `assets/` — optimized, actual handbook page images and Facebook share image

## Launch on GitHub Pages

1. Create a public GitHub repository (for example, `sweet-until-im-not`).
2. Upload **the contents of this folder** to the repository root, or push with Git.
3. In the repo, go to **Settings → Pages**. Select **Deploy from a branch**, `main`, `/ (root)`, then save.
4. GitHub will publish it at something like `https://YOUR_USERNAME.github.io/sweet-until-im-not/`.
5. Verify the hero, gallery and links on desktop and mobile.

## Connect Stripe when you're ready

1. In Stripe, create a product and a Payment Link for the digital handbook.
2. Open `js/config.js` and replace the empty URL:

   ```js
   window.STORE_CONFIG = {
     checkoutUrl: 'https://buy.stripe.com/YOUR_PAYMENT_LINK'
   };
   ```

3. Commit and publish the change. All **Buy Now** and **Give Her the Guide** buttons will then open your Stripe Payment Link.
4. **Important:** Configure secure PDF delivery after purchase (a supported digital-download integration or fulfillment workflow). A Stripe Payment Link alone does not automatically deliver the PDF unless you've set up that step. Add refund terms, support/contact details, and any relevant tax/settings before launch.
5. Until connected, the CTA leads to `checkout.html`, which explicitly says checkout isn't live and does not collect payment.

## Facebook link preview

- A `1200 × 630` sharing image is provided at `assets/facebook-preview.jpg`.
- In `index.html`, replace `https://YOUR_DOMAIN/assets/facebook-preview.jpg` in `og:image` with the **absolute public URL** to the image on your hosted site. Facebook link previews need a publicly reachable URL.
- After you publish and update the metadata, use Facebook's Sharing Debugger to refresh the card.

## Important prelaunch checklist

- Confirm the final product price before describing it publicly as 'about the price of a coffee.'
- Finalize the PDF, preview/sample pages, print instructions, and digital-delivery workflow.
- Verify accurate page numbering in any included sample images: illustrated draft pages are used here as visual previews, and final booklet pagination may still change.
- Ensure self-defense techniques and tool information receive appropriate safety/legal review before selling.
- Update copyright, contact information, privacy/refund terms, and the title/metadata if your branding changes.

## Local preview

From this folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Content note

All book preview images come from the drafted handbook artwork. The website intentionally features nonviolent sample pages (awareness, boundaries, checklists and tools selection), rather than physical self-defense maneuvers.
