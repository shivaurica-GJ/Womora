# WOMORA — Clothing Website (Frontend Only, Next.js)

This is a static demo storefront built with **Next.js (JavaScript only)** matching the brief.

## Features
- Sticky navbar with logo (WOMORA), search, wishlist, account, and cart icons.
- Hero with large banner + **Shop now** CTA.
- Sections: Featured, **Kurtis (Women)**, **Jeans**, **Tops**.
- Product cards show sizes on hover (XS-3XL).
- Product detail page with gallery grid (left) and buy panel (right) including size selection and **Add to bag**.
- Product data from `data/products.json` (no backend).
- Theme and layout inspired by the provided screenshots.

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Notes
- Images are loaded from Unsplash for portability; replace with your assets under `/public` if desired.
- Update product catalog in `data/products.json`.
