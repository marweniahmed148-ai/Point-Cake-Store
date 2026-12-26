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

## Product photos

The logo and Red Velvet image currently live in `assets/`. The remaining cake photos should be added when their original image files are available.
