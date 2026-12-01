# Dew & Daylight: concept Shopify theme

An Online Store 2.0 theme built as a portfolio project by Paolo Miguel Hildawa.
Dew & Daylight is a fictional brand; the products and reviews in the preview are sample data.

## What's inside
- `layout/theme.liquid`: base layout with header/footer **section groups**
- `sections/`: customisable sections with `{% schema %}` settings and blocks (hero, featured collection,
  steps, image with text, testimonials, newsletter, product, collection, cart, search, 404)
- `snippets/`: reusable product card and price
- `templates/*.json`: JSON templates, so merchants can rearrange sections in the theme editor
- `config/`: theme settings (colours, corner radius) and defaults
- Product page: variant picker (vanilla JS), Product structured data (JSON-LD) and metafield-driven blocks
  (`custom.subtitle`, `custom.roast_level`, `custom.tasting_notes`, `custom.key_ingredients`, `custom.specs`)

## Try it on a development store
```
shopify theme dev --path .
```
Fonts are bundled under the SIL Open Font License; illustrations are original artwork for this theme.
