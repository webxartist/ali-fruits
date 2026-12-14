# AliFruits — admin-managed fruit store

A responsive Next.js 15 + React 19 + MongoDB fruit-commerce starter styled with Tailwind CSS v4 and a small custom design layer. The storefront uses Cash on Delivery only.

## Admin-managed website controls

Sign in at `/admin/login`. The protected `/admin` dashboard manages:

- Fruit catalogue: products, categories, prices, units, SKU, stock, featured/trending/seasonal flags and visibility.
- Orders: order status, COD collection/payment status, delivery partner, tracking reference, estimated delivery and admin notes.
- Reviews: moderation and publishing of verified-purchase reviews.
- Homepage hero slider: multiple image or muted looping video slides, heading, eyebrow, description, CTA, destination and active state.
- Campaign banners: image/video promotions for seasonal events, festivals, offers and announcements.
- Store content: site name, tagline, homepage section headings/descriptions, contact information, delivery fee and free-delivery threshold.
- Website navigation, footer copy and social profile links.
- SEO and local discovery fields: title, description, keywords, social sharing image, service area and Google Business Profile URL.
- Delivery serviceability: PIN-code allowlist and delivery estimate.

Media is managed using direct HTTPS image/video URLs. For secure uploads from the dashboard, configure a storage provider such as Cloudinary or S3 and add a signed upload endpoint; no storage credentials are included in this project.

## Customer ordering

- Visitors can browse the storefront and product catalogue.
- Checkout places Cash on Delivery orders only.
- Product stock is checked and reserved when the order is created; failed order creation rolls stock back.
- Customers can track orders using the order number and checkout phone number.
- Admin status updates are recorded in order history and displayed in tracking.
- Reviews are limited to delivered purchases and require admin approval before publication.

## Local setup

1. Use Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `MONGODB_URI`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (32+ random characters) and `NEXT_PUBLIC_SITE_URL`.
5. Run `npm run dev` and open `http://localhost:3000`.
6. Sign in at `/admin/login` and configure products, delivery PIN codes and website content.

## GitHub + Vercel

1. Push the project to a private or public GitHub repository. Never commit `.env.local`.
2. Import the repository into Vercel.
3. Add the environment variables from `.env.example` to the Vercel project.
4. Deploy and test on the preview URL before connecting the production domain.
5. Test admin authentication, product updates, COD checkout, stock reservation, order tracking, review moderation and mobile navigation.

GitHub hosts the source repository; it is not a payment processor. The store currently has COD-only checkout and does not require a payment gateway.

## Production checklist

- Set real store address, phone, email, service area and accurate delivery PIN codes.
- Add real product photography and accurate pricing/weights.
- Configure an external media-storage provider for secure dashboard uploads instead of public arbitrary URLs.
- Configure an SMS/WhatsApp provider if customers should receive messages outside the on-site order tracker. Provider credentials and approved message templates are required; they are not included.
- Add rate limiting, audit logs, backups, privacy/terms/returns policies and operational monitoring before public launch.
- Confirm local tax/invoice and food-business compliance requirements with a qualified professional.

## Verification

The edited source passed a TypeScript JSX transpilation syntax check. A full Next.js production build and live MongoDB/deployment test were not run in this environment because dependency installation did not complete. Do not treat this ZIP as a verified live deployment.

## Customer experience additions

- Visitors can browse the catalogue without an account; customer sign-in is required for cart actions, wishlist and checkout.
- Customer accounts include order history, delivery progress, editable profile/address and a saved wishlist.
- Product detail routes show descriptions, pricing, stock, similar products and verified customer reviews.
- Reviews are accepted only when the order is delivered and the order number + checkout mobile match a product in that order. Verified reviews publish automatically; admins can hide inappropriate reviews from the Reviews tab.
- Customer order history refreshes periodically so status changes made by admins appear without the customer manually reloading.
- Contact form enquiries are stored in MongoDB and can be reviewed/updated from Admin → Enquiries.
- Public About, FAQ, Contact, Delivery Policy, Terms and Privacy pages are linked in the storefront/footer and sitemap.
- Checkout remains Cash on Delivery only.

## Latest UI and customer-experience update
- Responsive admin navigation: full sidebar on desktop, readable multi-column navigation on tablets, and touch-scrollable labeled navigation on phones.
- Removed Track Order from the main navigation. Customers can open tracking details directly inside each order card in My Orders; the signed-in account supplies their phone identity.
- Added cart and wishlist feedback popups. Cart confirmation includes View Cart and Proceed to Checkout actions; wishlist confirmation links to the saved wishlist.
- Customer account refresh checks order status and displays an in-app notification when an existing order changes to Delivered.
- Replaced category emoji with consistent Lucide line icons and added a seventh Tropical Fruits category tile.
- Added animated hero image zoom/reveal and responsive overlay styling.
- Removed the generic homepage review feed; reviews are shown on their matching product detail pages only.
- Customer registration remains multi-account: each customer has a separate account identified by a unique 10-digit mobile number.

Testing note: source JS/JSX syntax was parsed successfully. A full dependency install, Next.js production build, and live browser/database test still need to be run in the deployment environment.

## Customer mobile OTP authentication

Customer sign-in and account creation use SMS one-time passwords through **Twilio Verify**. Password-based customer registration/login has been disabled. The browser never receives Twilio credentials and OTP codes are verified by Twilio's Verify API before a signed, HTTP-only customer session cookie is issued.

1. Create a Twilio account and a **Verify Service** in the Twilio Console.
2. Copy the Account SID, Auth Token and Verify Service SID into the Vercel project environment variables:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_VERIFY_SERVICE_SID`
   - `CUSTOMER_PHONE_COUNTRY_CODE=+91` for Indian mobile numbers.
3. Enable SMS for the destination countries in Twilio's Geo Permissions and complete any sender, regulatory and business verification required by Twilio for India.
4. Redeploy after adding the variables. Test a new account, existing account, incorrect OTP, expired OTP and resend flow using real test phones.
5. Configure the Verify Service's rate limits and fraud-prevention settings in Twilio. Monitor delivery, verification and spend logs.

OTP delivery cannot work until valid Twilio credentials, a Verify Service and destination-country permissions are configured. Do not expose these secrets in `NEXT_PUBLIC_*` variables or commit them to Git.

## Homepage content order and banners

The homepage now follows this customer journey: Hero slider → Shop products → Shop by category → trust strip → campaign offers. The previous decorative bottom banner and its dummy fruit-emoji artwork have been removed from the storefront and website settings. Hero slides and offers have separate admin sidebar tabs; each entry can be edited in its fields, activated/deactivated, removed and saved independently. Local media paths must point to files inside `public/`; external URLs must be direct image/video URLs.

The storefront no longer uses decorative fruit emoji as substitute product photography. Add actual product images in the admin catalogue for the intended production appearance.


## Product image uploads and automatic SKU

In Admin → Products, create or edit a product and upload its main image directly from your device. Additional gallery images can be uploaded in the same form. Images are stored in Cloudinary under `alifruits/products`; the upload endpoint is admin-session protected and accepts JPG, PNG, WEBP and AVIF up to 10 MB. The storefront image URL uses Cloudinary `f_auto,q_auto` and responsive width transformations for automatic format/quality optimisation. You can still paste an existing image URL if required.

New products receive an automatically generated `ALF-...` SKU when saved. The SKU is read-only in the admin form; existing SKUs are retained when editing.

### Required Vercel environment variables

Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in Vercel → Project → Settings → Environment Variables, then redeploy. Obtain these values from the Cloudinary Console. Never expose the API secret in browser code or commit real credentials. Uploads are unavailable until these variables are configured.


## Cloudinary signature troubleshooting

The product image upload route signs the exact `folder` and `timestamp` parameters on the server using SHA-1 and the Cloudinary API secret. The API secret is never sent to the browser.

If Cloudinary returns `Invalid Signature`:
1. In Cloudinary Console, copy the **Cloud name**, **API Key**, and **API Secret** from the same account/environment.
2. In Vercel → Project → Settings → Environment Variables, update `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. Do not include quotation marks or leading/trailing spaces.
3. Ensure all three values belong to the same Cloudinary account. If the API secret was regenerated, replace the old value.
4. Apply the variables to the deployment environment you use (Production and/or Preview), then trigger a fresh redeployment.
5. Retry with a small JPG or PNG image.

Never paste or send your API secret in chat, source code, screenshots, or browser-side JavaScript. If credentials were exposed, rotate the API secret in Cloudinary and update Vercel.


## Admin media uploads and live catalogue updates
- Admin media uploads support JPG, PNG, WEBP, AVIF, MP4, WEBM and MOV through the authenticated Cloudinary server route. Images are delivered with automatic format/quality and width optimization; video assets are uploaded as Cloudinary video resources.
- Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `.env.local` for local development. Restart `npm run dev` after changing them.
- Homepage, product listing API, storefront settings and product detail pages use dynamic/no-store behaviour so deleted or updated products are not held in a stale static page cache.
- Store logo can be uploaded from Admin → Website settings → Store logo.
- Hero slides, offers, fallback hero media, category visuals and product media are independently managed in Admin.

- Product cards request compact Cloudinary image variants (560px square, automatic format/quality) to reduce mobile image transfer.
- Admin dashboard activity records product add/update/remove events in the global settings document and displays the most recent entries.

- Admin uploads use an authenticated server-generated Cloudinary signature, then upload the media directly from the browser to Cloudinary. This avoids proxying large video files through the Next.js/Vercel function request body. The API secret never reaches the browser.
