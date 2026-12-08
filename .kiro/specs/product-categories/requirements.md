# Requirements: Product Categories

## Context (analysis findings)
- `Products` has exactly 10 columns; the "User Credentials" and "Database Schema" challenges (`routes/search.ts`, `test/api/search.test.ts`, `test/cypress/e2e/search.spec.ts`) depend on that count. The `Products` table and `routes/search.ts` MUST stay unchanged.
- Products are seeded from `products:` in `config/*.yml`, validated by `ProductSchema` (`lib/config.schema.ts`) and created in `data/datacreator.ts`.
- The frontend loads all products once via `/rest/products/search?q=` and paginates client-side (`search-result.component.ts`).

## User stories
1. As a shopper, I can see the list of product categories so I know what the shop sells.
2. As a shopper, I can filter the product list by one category and clear the filter to see all products.
3. As a shop operator, I can assign a category to each product in my YAML config.

## Acceptance criteria (EARS)
### Backend
- B1: WHEN the server starts THEN the system SHALL create a `Categories` table and a `ProductCategories` link table, and seed categories from the `category` field of configured products.
- B2: A product SHALL have at most one category; a category SHALL have many products.
- B3: `ProductSchema` SHALL accept an optional `category` string. Configs without it SHALL remain valid; those products are uncategorised.
- B4: WHEN a client sends `GET /rest/products/categories` THEN the system SHALL return `{ status: 'success', data: [{ id, name, slug, productIds: number[] }] }`, sorted by name, excluding soft-deleted products from `productIds` and excluding categories with no visible products.
- B5: The endpoint SHALL be read-only and unauthenticated (same as product listing). `/api/Categories` write methods are not exposed.
- B6: Category names SHALL be translated through `req.__()` like product names.
- B7: The `Products` table, `routes/search.ts`, and existing challenge behaviour SHALL be unchanged (RSN and existing tests pass).
- B8: `config/default.yml` SHALL assign a category to every product.

### Frontend
- F1: The shop page SHALL show a category filter (chips) with an "All" option, shown only when at least one category exists.
- F2: Selecting a category SHALL show only its products, reset to page 1, and update the result count/empty state.
- F3: The filter SHALL combine with the text search (`?q=`).
- F4: The selected category SHALL be reflected in the URL (`?category=<slug>`), so it survives reload and is shareable.
- F5: IF the category request fails THEN the shop SHALL still list all products without the filter.
- F6: Chips SHALL be keyboard accessible and expose `aria-pressed`.

## Out of scope
Category admin UI, multiple categories per product, category images, category-aware SQL search.
