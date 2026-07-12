# Porting the example site into your live Lightspeed store

This prototype is a **preview** — a picture of where the real site could go. Below is how to move each
improvement into your live Lightspeed admin, roughly in priority order (biggest traffic/sales lever first).
None of it requires rebuilding the site — most are settings and content blocks you already have access to.

> Where things live in Lightspeed eCom: **Design → Customize theme** (layout, content blocks, custom code),
> **Products** (per-product info + SEO), and each page's **SEO / Page settings** panel (title + meta description).

---

## 0. How to add this to your live Lightspeed site

**Important mental model:** this example site is a set of plain HTML files. You do **not** upload these files
as your Lightspeed site — Lightspeed is a hosted, theme-based builder, so instead you **recreate this content
and structure inside Lightspeed's editor**, using the files as the exact blueprint (copy, layout, links, SEO
text). Think of `example-site/` as the design spec, not a drop-in replacement.

There are two routes, and most people use a mix:

### Route A — In the Lightspeed editor (no code, recommended for you)
This covers ~80% of the preview and needs no developer.
1. **New pages** (Desert Hats, Wholesale, Events): in Lightspeed go to the page/navigation manager
   (often **Design → Navigation** or the **Pages/Content** area), **add a page**, give it a name and URL
   slug (`/desert-hats`, `/wholesale`, `/events`), then add it to the top menu. Repeat for each.
2. **Build each page from content blocks:** open the page in **Design → Customize** and add blocks that
   match the preview — a **cover/hero** (image + heading + buttons), **text + image** rows (Our Story,
   Desert Hats styles, wholesale lines), an **image gallery** (the shop/hat grid), a **call-to-action**
   (newsletter, wholesale email button), and a **map/location** block (Visit). Paste in the copy from the
   matching `.html` file.
3. **Set each page's SEO** (title tag + meta description) in that page's **SEO / Page settings** — use the
   exact text from Section 1 below and the `<title>`/`<meta description>` at the top of each `.html` file.
4. **Fill product alt text + descriptions** in **Products**, per Section 5.
5. **Add apps** from the Lightspeed app store for **reviews** and **rich snippets/schema** (Section 3 & 6).

### Route B — Custom code (for the finishing touches)
A few things the visual editor can't do — mainly the **JSON-LD structured data** (LocalBusiness, Product,
Festival) — go in as code:
- In **Design → Customize → Edit code** (or a **"Custom HTML"** block), paste the `<script type="application/ld+json">`
  blocks from the preview's `<head>` into your theme header. Fill in your real phone number.
- Any custom layout/spacing you want beyond the blocks can go in the theme's custom CSS.
- If you'd rather hand this off: **give a Lightspeed developer this GitHub repo** — it's a complete,
  unambiguous spec (pages, copy, links, SEO, schema). That turns a vague "make my site better" into a
  fixed-scope job.

### A safe way to work
- Lightspeed keeps your current theme live while you edit. Where possible **duplicate your theme** first and
  build on the copy, or build the new pages as **unpublished/hidden** until they're ready, then publish.
- Do it in the priority order in the rest of this document — titles/meta and Google Business Profile first.

> Reminder: some things in the preview are placeholders you must swap for real values in Lightspeed — your
> **phone number**, real **product prices**, and photos for the **festival**, **French chore jackets** and
> **desert men's shirts** (files `assets/festival.jpg`, `assets/chore-jacket.jpg`, `assets/mens-shirt.jpg`).

---

## 1. Fix the page titles & meta descriptions (fastest SEO win)

Your homepage title today is just **"Gift shop near Joshua Tree"** with a generic description. Titles and
meta descriptions are the single easiest lever for getting found on Google.

In Lightspeed, edit each page's **SEO settings** (Title tag + Meta description):

| Page | Use this Title tag | Use this Meta description |
|------|--------------------|--------------------------|
| Home | `Desert General Store — Gifts, Hats & Books near Joshua Tree \| Twentynine Palms, CA` | `A curated desert boutique in Twentynine Palms, minutes from Joshua Tree. Shop handcrafted Desert Hats, books, bags and gifts online — or visit us in Tin Town. Free U.S. shipping over $75.` |
| Shop | `Shop All — Desert Hats, Books, Bags & Gifts \| Desert General Store` | `Browse handcrafted Desert Hats, desert reads, bags, home goods and jewelry. Curated in Twentynine Palms near Joshua Tree.` |
| Desert Hats | `Handcrafted Desert Hats — Made in California \| Desert General Store` | `Hand cut-and-sewn canvas sun hats. 700+ sold. Made in California, shipped from Twentynine Palms near Joshua Tree.` |

Keep titles ~55–60 characters and always include **the brand name + a location keyword** (Twentynine Palms /
Joshua Tree). Give every product its own title + description too — the prototype's product page shows the shape.

## 2. Add an `<h1>` and clear hero on the homepage

Your live homepage has **no `<h1>`** — Google uses it to understand the page. In the theme's hero/top content
block, make the main headline the real `<h1>` (`Never Underestimate the Desert`) and add the two buttons:
**Shop Online** (primary) and **Visit the Store**. See `index.html` hero section.

## 3. Add structured data (LocalBusiness + Product) — unlocks Google rich results & the local pack

Your site currently has **zero structured data**. This is what gets you the map pin, star ratings, hours, and
price shown directly in Google.

- **LocalBusiness/Store schema** (hours, address, geo, phone): copy the first `<script type="application/ld+json">`
  block from `index.html` into your theme's **custom code / header** (Design → Customize → Edit code, or a
  "custom HTML" block). Fill in your real **phone number** and confirm the lat/long.
- **Product schema** (price, availability, rating): easiest path in Lightspeed is a **reviews/SEO app** from the
  app store (e.g. a rich-snippets or product-reviews app) that injects Product schema automatically. If you'd
  rather hand-code it, the `Product` block in `product.html` is the exact template.
- Validate anything you paste at **[search.google.com/test/rich-results](https://search.google.com/test/rich-results)**.

## 4. Turn on Google Business Profile (local foot traffic)

Not on the website itself, but the highest-leverage move for **walk-in tourists**. Claim/complete your
**Google Business Profile** (google.com/business): exact address, the 11–2 & 6–9 hours, category "Gift shop",
photos, and posts. This + the LocalBusiness schema above is what puts you on the map near Joshua Tree.

## 5. Add alt text to every image

Content and product images on the live site have **no `alt` text** — bad for accessibility, image SEO, and
Google Images. In Lightspeed, each product image has an **alt text** field; fill it with a plain description
(see the `alt="..."` values throughout the prototype for the style: "Classico handcrafted canvas Desert Hat in natural tan").

## 6. Add trust signals & reviews

- Add the **trust strip** (LA Times feature · 700+ hats sold · free shipping over $75 · easy returns · secure
  checkout) high on the homepage — a content block with an icon row (see `.trust` in `index.html`).
- Install a **product reviews app** so customers can leave star ratings; this also feeds the Product schema in step 3.

## 7. Add an email capture

There's no mailing-list signup today. Add a **newsletter block** ("Postcards from the desert") in the footer or
as a section, wired to your email tool. If you later move the Desert Hats retailer email into **Mailchimp/Klaviyo**
(noted in `HOW-TO-SEND.md`), use that same provider's embed form here so store + wholesale lists live together.

## 8. Make the "Visit us" block prominent

Pull address, hours, an embedded Google map, a **Get directions** button, and the nearby anchors
(Kitchen in the Desert, Ramsey 29) into a dedicated homepage section — see the `#visit` block in `index.html`.
Great for the tourist who's already in town and searching on their phone.

---

## Suggested order of attack
1. Titles + meta descriptions (steps 1) — an afternoon, immediate SEO effect.
2. Google Business Profile (step 4) — free, drives foot traffic fast.
3. `<h1>` + Visit block + trust strip + email capture (steps 2, 6, 7, 8) — theme content edits.
4. Structured data + reviews app (step 3) — the compounding SEO win.
5. Alt text pass across products (step 5) — ongoing, do it as you edit products.

## What this prototype is / isn't
- **Is:** a faithful visual + technical target you can point a theme at, and copy/paste content from.
- **Isn't:** connected to your real catalog, cart, or checkout. Prices and some product photos are placeholders;
  the reused hat/designer photos are yours, the book/bag/jewelry photos are stand-in stock images to be swapped
  for your real product shots.
