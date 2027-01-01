# Point Cake Store

A bilingual (Arabic/English) storefront for Point Cake in Buraydah, Saudi Arabia.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server, for example:

```sh
python3 -m http.server 8000
```

## Current order flow

The storefront shows the cake catalog and sends order details to the business WhatsApp number. Orders require at least one day's notice and include a SAR 15 delivery fee within Buraydah. Large-cake prices are shown as SAR 120–145 and must be confirmed with the customer.

This is a static first version: selected reference photos are not uploaded automatically. Customers are reminded to attach their image in the WhatsApp chat. Bank-transfer details and payment processing have not been configured.

## Supabase product reviews

The storefront connects to Supabase using the public project URL and publishable key in `supabase-config.js`. A publishable key is intended for browser use; never put a `service_role` or secret key in this file.

To enable reviews:

1. In the Supabase SQL Editor, run `supabase/reviews-schema.sql`.
2. Deploy the updated static site.
3. Review submitted entries in the Supabase Table Editor (`product_reviews`) and change `status` from `pending` to `approved` to publish them. Set abusive entries to `rejected`.

Visitors can read only approved reviews. New entries must confirm a purchase and are stored as pending; the confirmation is self-reported, not independently verified by the current WhatsApp-only order flow. Reviews are text-only and do not upload files to Supabase Storage.

## Product photos

The logo and Red Velvet image currently live in `assets/`. The remaining cake photos should be added when their original image files are available.
