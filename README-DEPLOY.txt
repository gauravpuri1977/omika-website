OMIKA COUTURE — LIGHT THEME COMMERCE UPDATE
=============================================

This is an updated deployment overlay for the existing GitHub Pages repository:
https://github.com/gauravpuri1977/omika-website

It builds on the corrected homepage deployment package. The homepage file is included unchanged;
the Adah listing, all 16 product pages and the cart have been aligned to the current homepage.

WHAT THIS UPDATE CHANGES
------------------------
1. Adah listing (adah/index.html)
   - Matches the homepage Founder’s Note top bar, navigation header, burger menu, logo,
     login and footer.
   - Uses the current warm light palette and the homepage's DM Sans / Italiana typography.
   - Removes the product-count label and the four product-type filter chips.
   - Retains product search and price sorting.
   - Adds a floating up-arrow that appears after scrolling and smoothly returns to the top.

2. Product pages (products/*.html — all 16 pages)
   - Matches the homepage top bar, header, desktop navigation, burger menu, login and footer.
   - Uses the same warm light palette, fonts, surfaces and accent colour.
   - Changes the primary CTA label to “Buy Now”; the action still opens the WhatsApp enquiry
     for the selected product and selected upper/lower sizes.
   - Adds separate “Size chart” controls for upper and lower garments.
   - Retains the three promise graphics: Pure Fabrics, Worldwide Shipping and
     Customisation Available.
   - Keeps separate upper/lower size selection, quantity, custom-size notes, policy links,
     and the “More from Adah” suggestions.

3. Cart (cart/index.html)
   - Matches the homepage top bar, header, burger menu, login and footer.
   - Uses the same warm light theme and typography.
   - Preserves the existing cart contents, quantity controls, remove action and WhatsApp handoff.

4. Shared assets
   - assets/omika-light-commerce.css: light theme and homepage-aligned commerce layout.
   - assets/omika-whatsapp.js: menu, size-chart, newsletter-feedback and back-to-top interactions,
     plus the existing WhatsApp cart/product behaviour.

SIZE CHART IMPORTANT NOTE
-------------------------
The supplied product workbook contains size labels (XS, S, M, L, XL, Custom), but it does not
contain numeric body or garment measurements. To make the size-chart interaction reviewable,
this build uses clearly labelled indicative body measurements in inches:

Upper garment: bust, waist and shoulder.
Lower garment: waist and hip.

These are not verified Omika measurements and are not garment measurements. Please replace
or approve the values with Omika's final size chart before the pages are published for sales.

DEPLOYMENT
----------
1. Unzip this package.
2. Copy the contents into the ROOT of the existing omika-website repository.
3. Preserve the folder structure and allow the updated files to replace their matching paths.
4. Preserve the existing root CNAME; this package does not include or replace it.
5. Keep all existing repository assets listed below.
6. Commit and push only when you are ready to deploy.

UNCHANGED FILES REQUIRED FROM THE EXISTING REPOSITORY
-----------------------------------------------------
- assets/omika-logo-transparent.png
- assets/shop.css
- Existing product images in Adah/Images/
- Existing homepage videos/posters and editorial assets
- account.html, founder-note.html and policy pages

FUNCTIONAL NOTES
----------------
- No files have been changed directly in GitHub; this is a deployment package only.
- The product “Buy Now” action continues to open WhatsApp at +91 9997474682.
- The cart continues to send the selected items and sizes to WhatsApp.
- The website does not process online payment or create a carrier shipment.
- The newsletter form displays a setup notice; connect it to an email marketing platform to activate subscriptions.
- The DTDC serviceability checker remains removed.


LATEST READABILITY AND BRAND-PROMISE UPDATE
-------------------------------------------
- Replaced the three earlier generic promise icons with the exact three illustrations
  cropped from the latest user-supplied reference screenshot.
- Added the visible titles and supporting descriptions under each illustration:
  Pure Fabrics, Worldwide Shipping and Customisation Available.
- Enlarged size-chart links, XS/S/M/L/XL/Custom size selectors, Add to bag and Buy Now.
- The cart now displays upper-garment and lower-garment selections as separate,
  high-contrast size chips, with a larger quantity label/value.
- Enlarged the cart's WhatsApp confirmation note.
- Aligned Adah listing short descriptions and prices to the homepage's product-card
  typography and improved the homepage catalogue text size for consistency.
- Applied a consistent DM Sans body typeface, higher-contrast text, comfortable
  line spacing and larger key controls across the commerce experience.
- Italiana remains reserved for display headings to preserve Omika's editorial style.

The existing size-chart caveat remains: numeric measurements are indicative only and
must be approved/replaced with Omika's actual sizing before production.


ADAH LISTING COMPACT LAYOUT UPDATE
----------------------------------
- Reduced the announcement bar and navigation heights.
- Tightened breadcrumb, collection heading, description and search/sort spacing so
  the product grid starts much higher in the viewport.
- Search placeholder now reads “Search”.
- Removed the “Adah” stamp from the top-left of all 16 product images.
- Removed “View piece” text from all product cards; the entire card remains clickable.
- A single item in the final product row is centred. This also applies to one search
  result and adapts to desktop and mobile grid columns.

New listing-only stylesheet:
- assets/adah-listing-refinements.css


ADAH LISTING ALTERNATE VIEW AND FOOTER REFINEMENT
-------------------------------------------------
- Removed the introductory sentence below the Adah title.
- Added a top-right “View 4-column layout” link on adah/index.html.
- Added adah/four-column.html, showing four products across on desktop with adjusted
  image proportions and smaller product-card typography to suit the denser grid.
- The alternate page has a “View 3-column layout” link back to adah/index.html.
- Both pages retain the same products, product links, search, sorting, header and footer.
- On tablet and mobile, the alternate view gracefully adapts to three or two columns.
- Final-row centring logic accounts for the active layout.
- Reduced shared footer padding, heading/list gaps and newsletter spacing to remove
  unnecessary vertical whitespace while keeping the existing content and links.


SITE-WIDE FOOTER SPACING
------------------------
The footer has also been compacted consistently on the homepage, Adah listing,
all product detail pages and the cart. Reduced top/bottom padding, heading margins,
link-list gaps and newsletter spacing preserve all existing footer content while
reducing unused vertical space.


SITE-WIDE DESIGN AND ACCOUNT / FOUNDER UPDATE — 12 DECEMBER 2026
----------------------------------------------------------------
- All interactive buttons now use rounded edges and stronger visible borders.
- Product titles are smaller and bold across homepage, Adah listings, product detail
  pages, related products and cart.
- The homepage header is sticky and remains visible while scrolling.
- Added OMIKA favicon assets (PNG and ICO) for the browser tab.
- The founders' note now uses the supplied founders' portrait, a compact editorial
  two-column layout, justified bold main paragraphs, and the shared site header/footer.
- The account/create-account page has a tighter layout, shared site header and full
  shared footer. Its “Chat with Omika” link includes a WhatsApp icon.
- The cart/WhatsApp checkout CTA includes a WhatsApp icon and the checkout layout
  has reduced vertical spacing.
- Product detail pages have reduced gaps between title, price, sizing, actions,
  brand promises and accordions.
- The shared full footer is included on account, founders' note and all policy pages.
- Newsletter sign-up remains a presentation-only placeholder and does not store or
  submit email addresses.

New root pages included in this overlay:
- founder-note.html
- account.html
- shipping-policy.html
- returns-exchange.html
- terms-conditions.html
- privacy-policy.html
- cancellation-policy.html

Preserve the existing CNAME and repository assets not explicitly replaced by this
package. This is an overlay package; it does not push changes to GitHub.


SITE-WIDE CONSISTENCY REFINEMENT — 12 DECEMBER 2026
---------------------------------------------------
- Top navigation now contains only direct links; all desktop dropdown submenus and
  chevrons have been removed. The burger menu remains available for mobile navigation.
- Obsolete second-collection references and the unused empty-cart link have been removed.
- Founder’s Note ribbon and its link now have clear borders, with no top gap.
- Homepage hamburger button now has a visible border.
- Newsletter input and Subscribe button have a visible gap. Subscribe uses the same
  border, radius, typography scale and button proportions as Login.
- Footer payment icons have been removed. Instagram now sits left-aligned in their
  former position, with copyright aligned to the right.
- Product listing metadata, titles and descriptions use fixed, consistent text rows
  to align all product cards across both three-column and four-column views.
- Listing search and sort controls now have rounded, consistent borders.
- Text and arrows have additional inset spacing in bordered controls; the cart
  quantity badge sits inside the bag-control border.
- Adah collection headings and breadcrumb label are bold.

This remains an overlay package. Preserve the existing root CNAME and all existing
repository assets not explicitly replaced. No GitHub changes have been made.
