# Design: Product Categories

## Data model (no change to `Products`)
- `CategoryModel` (`Categories`): `id`, `name` (unique), `slug` (unique, lowercase-hyphen).
- `ProductCategoryModel` (`ProductCategories`): `ProductId` (unique, FK -> Products), `CategoryId` (FK -> Categories). Unique `ProductId` enforces one category per product.
- Relations in `models/relations.ts`: `ProductCategory.belongsTo(Product)`, `ProductCategory.belongsTo(Category)`; `Category.hasMany(ProductCategory)`.
- Rationale: a join table avoids altering `Products`, which would break the 10-column UNION SELECT challenges.

## Config
- `lib/config.schema.ts`: `ProductSchema.category: z.string().optional()`.
- `config/default.yml`: add `category` to each product (Juices, Smoothies & Drinks, Apparel, Stickers & Accessories, Books & Games, Tickets & Events, Art & Collectibles, Gadgets & Misc).

## Seeding (`data/datacreator.ts`)
After product creation, for each product with `category`: `findOrCreate` the Category (slug via small helper in `lib/utils.ts`), then create the `ProductCategory` link. Errors are logged, not thrown (matches existing style).

## API
- New `routes/categories.ts`: `listCategories()` -> loads categories with links, joined to non-deleted products (`ProductModel` default paranoid scope), translates names with `req.__`, returns `{ status, data }`.
- Registered in `server.ts` next to `/rest/products/search` as `GET /rest/products/categories`. Uses Sequelize queries only (no string SQL).

## Frontend (separate branch, stacked on backend)
- `Services/category.service.ts`: `list()` -> `GET /rest/products/categories`.
- `Models/category.model.ts`: `Category { id, name, slug, productIds }`.
- New `CategoryFilterComponent` (`app-category-filter`): loads categories (failure -> hidden), derives selection from `?category=` on every `NavigationEnd`, emits `categoryChange(productIds | null)`; buttons with `aria-pressed`, "All" reuses `TITLE_ALL_PRODUCTS` (no edits to `i18n/*.json`, Crowdin).
- `SearchResultComponent` gets one new method `applyCategory(ids)` that swaps `dataSource.data` (text filter keeps working on top). `ngAfterViewInit`/`filterTable` are deliberately untouched: they sit inside RSN snippet regions (restfulXss/localXss challenges).

## Testing
- Server unit: slug helper. API: `test/api/categories.test.ts`. Frontend: Vitest specs for service and component filtering. Cypress: category filter spec.
- Gates: `npm run lint`, `npm run test:server`, `npm run test:api`, `npm run rsn`, frontend `npm run test:frontend`.
