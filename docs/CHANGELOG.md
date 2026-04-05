# Changelog — sample-angular-app

> Project changelog. Maintained by zenith-angular-agent.

---

## 2026-04-04 — Pass 6 Tier 5: DX (Final Tier)

- **Environment config:** `src/environments/environment.ts` + `environment.prod.ts` with `fileReplacements` wired in `angular.json` for production builds
- **Test coverage:** `@vitest/coverage-v8` configured — 100% statements, 100% lines, 100% functions, 98.24% branches. `npm run test:coverage` script added
- **Karma removed:** Dead Karma `test` builder removed from `angular.json` — Vitest is the only test runner
- **Pass 6 complete:** All 5 tiers finished. 65 tests, 13 spec files, full coverage.

## 2026-04-04 — Pass 6 Tier 3/4: Component Modernization

- **Components ported (5):** HomeComponent, LoginComponent, DetailsComponent, GlobalNavComponent, NotFoundComponent — all standalone, OnPush, `inject()`, Tailwind CSS
- **Templates:** All `*ngIf`/`*ngFor` replaced with `@if`/`@for` control flow, all Material components replaced with Tailwind markup, all flex-layout replaced with Tailwind flex/grid
- **MillionizePipe:** Standalone pipe ported from NgModule declaration
- **Routing:** `app.routes.ts` with `loadComponent`/`loadChildren` — true lazy loading for auth, account, home, and not-found features
- **AppComponent:** Updated with GlobalNavComponent + RouterOutlet, OnPush
- **Directory structure:** `feature/auth/`, `feature/account/`, `feature/home/`, `feature/not-found/`, `layout/`, `shared/pipe/` — each with index.ts barrel exports
- **Dropped:** 9 NgModules, MaterialModule (20 imports), GeneralModule, BaseComponent (`declare var Notifier`), Aggregate class, flex-layout, hammerjs
- **Tests:** 65 passing across 13 spec files (up from 44 in Tier 2)

## 2026-04-04 — Pass 6 Tier 2: Service Modernization

- **Base service classes:** `BaseService`, `BaseListService<T>`, `BaseSingleService<T>` — Signals-based abstract classes replacing the old `BaseService` with `declare var Notifier`
- **Domain models:** `Me`, `News`, `User` ported from Immutable.js Records to readonly TypeScript classes with interfaces
- **MeService:** `BaseSingleService<Me>`, computed `guest` signal, login/logout/update methods
- **NewsService:** `BaseListService<News>`, API response parsing with domain model conversion
- **Vite alias:** `~/` path alias added to `vite.config.mts` for test resolution
- **Tests:** 44 passing across 7 spec files (up from 3 tests in Tier 1)
- **Commit:** `417f20d`

## 2026-04-04 — Pass 6 Tier 1: Angular 18 Foundation

- Fresh Angular 18 standalone scaffold replacing Angular 5 codebase
- Tailwind CSS, Angular CDK, socket.io-client, Vitest + @analogjs
- ESLint with @stylistic (Allman brace enforcement), Prettier (non-TS only)
- `~/` path alias configured
- **Commits:** `689b3a1`, `a5c3ece`
