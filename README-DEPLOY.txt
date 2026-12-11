OMIKA COUTURE — UPDATED DEPLOYMENT PACKAGE
==========================================

This is a deployment overlay for the existing GitHub Pages repository:
https://github.com/gauravpuri1977/omika-website

It contains every changed or newly created file for this update. It does not duplicate unchanged production assets already in the repository.

WHAT THIS PACKAGE UPDATES
-------------------------
1. index.html
   - Restores a visible Login / My Account link to account.html#sign-in.
   - Shows named Adah product cards instead of product codes.
   - Makes product cards open individual product detail pages.
   - View all Adah pieces opens adah/index.html.

2. adah/index.html
   - Replaces the six-item/sample listing with all 16 Adah products from the supplied Excel workbook.
   - Adds search, product-type filters and price sorting.
   - Product cards show descriptive names, colours and prices, not SKUs.

3. products/<product-slug>.html (16 new pages)
   - Individual detail pages for all 16 Adah products.
   - Separate upper-garment and lower-garment size selectors (XS, S, M, L, XL, Custom).
   - Product descriptions, set includes, colour and care instructions are based on the Excel catalogue.
   - Removes the “Material & craftsmanship” and “Fit & size” sections.
   - Links Shipping, Returns & Exchanges and Cancellation policies.
   - Retains a “More from Adah” section with four other products on each page.
   - Uses the three icon-and-caption lockups cropped from the screenshot supplied in this conversation.

4. cart/index.html and assets/omika-whatsapp.js
   - Removes the delivery PIN-code checker and all demo-checkout content.
   - Buy Now opens WhatsApp for the selected single product.
   - The bag can hold multiple products and opens one WhatsApp enquiry containing all selected items.
   - WhatsApp destination: +91 9997474682.
   - Cart items retain upper/lower sizes, quantity and optional custom measurement notes.

5. assets/omika-refresh.css, assets/adah-products.json and three promise-logo PNGs
   - New styling additions, catalogue data and the screenshot-derived promise graphics.

DEPLOYMENT
----------
1. Download and unzip this package.
2. Copy the contents of the unzipped folder into the ROOT of the existing omika-website repository.
3. Preserve the folder structure. Allow the three existing paths to be replaced:
   - index.html
   - adah/index.html
   - cart/index.html
4. Add the new products/*.html and assets/* files.
5. Commit and push the changes to the repository's main branch (or your chosen deployment branch).
6. Wait for GitHub Pages to publish, then test the homepage, Adah listing, each product page, bag and WhatsApp handoff.

UNCHANGED FILES REQUIRED FROM THE EXISTING REPOSITORY
-----------------------------------------------------
The package intentionally reuses existing assets and pages. Keep these in place:
- assets/omika-logo-transparent.png
- assets/shop.css
- assets/film-silhouette.mp4, film-details.mp4, film-feeling.mp4, film-entrance.mp4
- assets/poster-silhouette.jpg, poster-details.jpg, poster-feeling.jpg, poster-entrance.jpg
- Adah/Images/OM-1009.jpg.webp, OM-1026.jpg.webp, OM-1027.jpg.webp, OM-1028.jpg.webp,
  OM-1029.jpg.webp, OM-1030.jpg.webp, OM-1034.jpg.webp, OM-1035.jpg.webp,
  OM-1110.jpg.webp, OM-1111.jpg.webp, OM-1112.jpg.webp, OM-1113.jpg.webp,
  OM-1114.jpg.webp, OM-1115.jpg.webp, OM-1116.jpg.webp, OM-1117.jpg.webp
- account.html, rasika/index.html and the existing policy pages.

CATALOGUE IMAGE NOTE
--------------------
The workbook row for OM-1035 lists OM-1036 as its image filename. The existing repository's Adah/Images folder contains OM-1035.jpg.webp and does not contain OM-1036.jpg.webp. This package uses OM-1035.jpg.webp to match the product SKU and the actual repository asset.

IMPORTANT FUNCTIONAL NOTES
--------------------------
- DTDC serviceability lookup has been removed completely, as requested. No PIN-code check is displayed.
- WhatsApp ordering is a customer enquiry/order handoff; the website does not take payment or create a carrier shipment.
- The Login link is restored and points to the existing account page. The account page's authentication service itself remains unconnected.
- The three promise graphics are taken from the screenshot provided and are not redesigned artwork.
