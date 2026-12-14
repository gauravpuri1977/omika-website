OMIKA COUTURE — LIGHT THEME COMMERCE UPDATE
=============================================

This is an updated deployment overlay for the existing GitHub Pages repository:
https://github.com/gauravpuri1977/omika-website

It preserves the current approved homepage structure and content from the latest site package.
The requested navigation, footer, collection and consistency corrections are applied across
the homepage, Adah listings, all 16 product pages, cart, account, Founder’s Note and policy pages.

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
- assets/shop.js (existing homepage/cart interaction script)
- Existing product images in Adah/Images/
- Existing homepage videos/posters and editorial assets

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
- Removed the text CTA from all product recommendation cards; the entire card remains clickable.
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


FINAL CONSISTENCY REPAIR — 12 DECEMBER 2026
-------------------------------------------
- Removed all desktop top-navigation submenu containers; top-bar items remain direct links.
- Removed all product-card collection stamps, including related-product cards.
- Removed footer payment marks; Instagram now occupies the left-most footer position.
- Aligned listing-card metadata, titles and descriptions to fixed shared rows, matching
  the supplied four-column screenshot. Product titles retain the editorial serif style.
- Added spacing inside the four-column layout link and cart count badge.
- Added rounded search and sort controls.
- Matched Subscribe and Login button typography, height, border and radius; separated
  the newsletter input and button with a visible gap.
- Added borders to the Founder’s Note ribbon and link, removed top spacing, and added
  a visible border to the homepage hamburger control.
- Standardised borders on common buttons and framed panels.
- Collection headings and collection labels are bold.

The final override stylesheet is linked last on every HTML page so that it takes
precedence over earlier page-specific styles. This package is an overlay for the
existing repository. Preserve the root CNAME and all unchanged repository assets.
No changes have been made directly to GitHub.


FINAL VERIFIED CONSISTENCY REPAIR — 12 DECEMBER 2026
----------------------------------------------------
This repair was checked against the actual page markup and rendered in Chromium.
The final stylesheet, assets/omika-final-consistency.css, is linked LAST in the
head of every HTML page so it overrides older page-specific rules.

Verified changes:
- Removed all top-navigation submenu containers; top-bar items are direct links only.
- Removed all product-card Adah stamp elements across the site (64 elements removed),
  with a global CSS safeguard so the stamp cannot reappear from retained styles.
- Aligned product metadata, title and description rows on both three-column and
  four-column listing pages. The title and description start positions were checked
  across every card in the first row at desktop sizes; the mobile two-column layout
  was checked as well.
- Removed payment-method marks from all page footers and moved Instagram to the
  left-most footer position.
- Added borders to the Founder’s Note ribbon and its link, removed top spacing above
  the ribbon, and added the missing border to the homepage hamburger.
- Added a visible gap between newsletter email and Subscribe controls. Subscribe and
  Login now share the same font size, weight, border width, radius and height.
- Rounded the listing search and sort controls.
- Added internal padding to the listing layout-switch link and moved the cart count
  badge inside the shopping-bag border.
- Bolded the Adah collection heading and the collection label on product pages.
- Standardised common button and panel border colours/radii.

Final verification:
- 27 HTML pages included and linked to the final stylesheet.
- 16 Adah product pages retained.
- No product-card stamp markup remains.
- No top-navigation dropdown markup remains.
- No discontinued collection references remain.
- No footer payment-icon markup remains.
- Both listing layouts and the current homepage are retained.
- ZIP integrity test passed.

This is an overlay for the existing repository. Preserve the existing root CNAME,
Adah/Images product-photo directory, homepage videos/posters, logo and other media
assets not included in this package. Merge/overwrite the supplied files; do not delete
existing server folders or perform a clean wipe before uploading.

The updated HTML no longer references the absent legacy assets/shop.css and
assets/shop.js files. If those legacy files still exist on the server, they may remain;
they are not required by the updated pages. No changes have been made directly to GitHub.


LATEST REQUESTED REFINEMENTS — 12 DECEMBER 2026
-----------------------------------------------
- Removed the product recommendation-card text CTA from all 16 product detail pages.
- Removed the “A note from the founders” strip from the Founder’s Note page only.
- Set the Founder’s Note body paragraphs to regular (non-bold) weight.
- Updated the upper and lower size-chart note to: “For sizing questions or further
  details, please contact the Omika team. We’ll be happy to assist.”
- Centre-aligned the quantity number field on every product detail page.
- Rebuilt both Adah listing card text blocks in the same order as the homepage:
  product name, short description, then price.
- For the four products also featured on the homepage, the listing now uses the exact
  same name, short description and price as the homepage.
- Aligned product title, description and price rows across homepage, three-column
  listing and four-column listing cards. Reduced the gap between title and description.
- Increased the seven desktop navigation labels (Special Prices, New Arrivals,
  Shop By Collection, Shop By Occasion, Shop By Style, Shop the Look, Celebrity Look)
  to 14px, with a responsive 13px size on small screens.

The final stylesheet remains linked last on all HTML pages. The package remains an
overlay for the existing repository; preserve root CNAME and existing base assets.
No changes have been made directly to GitHub.


LATEST SCREENSHOT-DRIVEN FIXES — 14 DECEMBER 2026
-------------------------------------------------
- Rebuilt the footer as a true full-width three-column layout (Quick Links, Policies,
  Subscribe). The footer background now runs edge-to-edge, eliminating the visible
  side strips/inset panel. Footer lower band uses the same background and has no border.
- Removed fixed-height empty rows from homepage product cards. Product name is followed
  immediately by price.
- Removed short descriptions from product-page suggested-product cards. Suggestion
  cards now show product name followed immediately by price.
- Kept short descriptions off homepage and Adah listing cards; product detail pages
  retain their own product short description.
- Removed the extra vertical gap above View All; it now starts directly after the
  product grid. View All and Login controls both render at 40px high.
- Matched all five policy-page header backgrounds to the homepage's deep green header.
- Fixed stale homepage burger-menu anchors to point to existing sections.
- Removed dead references to missing legacy assets/shop.css and assets/shop.js.
- Checked all 27 HTML pages: no duplicate IDs, broken local non-media references,
  broken same-page anchors, or stale shop.css/shop.js references remain.

IMPORTANT SOURCE-PACK LIMITATION
--------------------------------
The supplied source ZIP does not contain the 16 Adah product photos or the five
homepage/collection poster images referenced by the HTML. These are listed in
MEDIA-ASSETS-NOT-IN-SOURCE.txt. They may already exist on the live server; preserve
those existing image/video assets when applying this overlay. The source pack did not
provide the media bytes, so this update does not fabricate or replace product imagery.


LATEST FOLLOW-UP REFINEMENTS — 14 DECEMBER 2026
-----------------------------------------------
- Replaced the logo-only black header on all five policy pages with the homepage header:
  Founder’s Note announcement strip, OMIKA wordmark, burger menu, search, cart and Login.
- Added the same responsive menu behavior on the policy pages. Search navigates to the
  Adah product search field; cart and Login link to their corresponding site pages.
- Corrected the narrow-screen header wordmark placement so it does not collide with
  the search/cart/Login controls. The supplied logo remains the only visible wordmark.
- Added 16px of clear space between homepage product pricing and the View All row.
  The View All button is centred both horizontally and vertically in its row and remains
  40px high.
- Reduced the final content-to-footer spacing by 50% on desktop and mobile:
  homepage, Adah listings, all product pages, cart, account, Founder’s Note and all
  five policy pages. For product and cart pages, both trailing section and main padding
  were halved so the combined footer gap is reduced by 50%.
- Rechecked desktop/mobile policy headers and responsive menu interaction.
