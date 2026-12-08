# Tasks: Product Categories

## Branch `feature/product-categories-backend` (from master)
- [x] 1. Add `slugify` helper to `lib/utils.ts`
- [x] 2. Add `models/category.ts`, `models/productCategory.ts`; register in `models/index.ts` and `models/relations.ts`
- [x] 3. Add `category` to `ProductSchema`; categorise all products in `config/default.yml`
- [x] 4. Seed categories/links in `data/datacreator.ts`
- [x] 5. Add `routes/categories.ts` and register `GET /rest/products/categories` in `server.ts`
- [x] 6. Tests: `test/api/categories.test.ts`, slug helper test
- [x] 7. (Skipped: `swagger.yml` only documents the B2B `/orders` API)
- [x] 8. Run lint, server tests, API tests, RSN

## Branch `feature/product-categories-frontend` (from backend branch)
- [x] 9. `category.model.ts`, `category.service.ts` (+ spec)
- [x] 10. `CategoryFilterComponent` with URL sync + `applyCategory` in `search-result.component.ts` (+ specs)
- [x] 11. Chip row in template and styles, a11y attributes
- [x] 12. Cypress spec for filtering
- [x] 13. Run lint, frontend tests, build
