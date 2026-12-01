# The Underground Pencil Exchange

A static school-supplies storefront prototype designed for GitHub Pages.

## Publish with GitHub Pages

1. Sign in to GitHub with help from a parent/guardian if needed.
2. Create a new **public** repository named `underground-pencil-exchange`.
3. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository's root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish. The address will look like `https://YOUR-USERNAME.github.io/underground-pencil-exchange/`.

## What works

- Responsive storefront and product search
- Demo shopping basket and checkout
- Owner dashboard to add/remove products and change prices/stock
- Shop title and sample balance controls
- Browser-local saving with `localStorage`

## Important limitations

This is a front-end prototype, not a secure production store:
- The owner panel has **no real authentication**. Anyone who opens the site can access it.
- Data is saved only in each visitor's browser; it is not shared between devices or customers.
- Checkout is simulated. No money is collected and no real orders are sent.
- Do not enter passwords, personal information, or payment details.
- Do not use this prototype to take real payments or store customer information.

For a real public shop with secure Super Admin accounts, shared inventory, and customer orders, add a trusted adult and use a secure server/database with server-side authorization. Never put secret keys or passwords in the website's JavaScript.
