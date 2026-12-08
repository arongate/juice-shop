# Tasks: Product Categories

## Branch `feature/product-categories-backend` (from master)
- [ ] 1. Add `slugify` helper to `lib/utils.ts`
- [ ] 2. Add `models/category.ts`, `models/productCategory.ts`; register in `models/index.ts` and `models/relations.ts`
- [ ] 3. Add `category` to `ProductSchema`; categorise all products in `config/default.yml`
- [ ] 4. Seed categories/links in `data/datacreator.ts`
- [ ] 5. Add `routes/categories.ts` and register `GET /rest/products/categories` in `server.ts`
- [ ] 6. Tests: `test/api/categories.test.ts`, slug helper test
- [x] 7. (Skipped: `swagger.yml` only documents the B2B `/orders` API)
- [ ] 8. Run lint, server tests, API tests, RSN

## Branch `feature/product-categories-frontend` (from backend branch)
- [ ] 9. `category.model.ts`, `category.service.ts` (+ spec)
- [ ] 10. Filter logic and URL sync in `search-result.component.ts` (+ spec)
- [ ] 11. Chip row in template and styles, a11y attributes
- [ ] 12. Cypress spec for filtering
- [ ] 13. Run lint, frontend tests, build
