# Graph Report - khodroyab  (2026-12-04)

## Corpus Check
- 410 files · ~282,004 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .example 1, (none) 1, .toml 1)

## Summary
- 2844 nodes · 9773 edges · 123 communities (116 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 101 edges (avg confidence: 0.85)
- Token cost: 188,738 input · 0 output

## Graph Freshness
- Built from commit: `ddf1756d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- subscriptions/actions.ts
- ProfileManager.tsx
- VerificationManager.tsx
- UserProfile.tsx
- admin-buy-ads.ts
- SearchableSelect
- MyAdForm.tsx
- CarOffersView.tsx
- BuyAdDetailManager.tsx
- Admin authentication flow
- PriceTableManager.tsx
- lucide-react
- colors/actions.ts
- lib/user-cars.ts
- panel-search.ts
- car-form/actions.ts
- PurchaseRequestButton.tsx
- otp.ts
- PurchaseRequestDetailManager.tsx
- lib/price-table.ts
- lib/system-settings.ts
- MyPriceTableManager.tsx
- normalizeDigits
- team/page.tsx
- (panel)/price-table/page.tsx
- prisma.ts
- buy/actions.ts
- search/page.tsx
- SaleAdFormModal.tsx
- price-table-shared.ts
- cars/actions.ts
- sale-ads/actions.ts
- cars/page.tsx
- price-list.ts
- sale-terms/actions.ts
- PanelShell.tsx
- guards.ts
- ContactView.tsx
- admin/auth-actions.ts
- BuyAdsManager.tsx
- getCurrentUser
- sponsors/actions.ts
- brands/actions.ts
- users/[id]/page.tsx
- ads/page.tsx
- compilerOptions
- Luxury Performance Car Branding
- package.json
- team/actions.ts
- BranchFormModal.tsx
- panel/auth-actions.ts
- dependencies
- scripts
- panel-search-shared.ts
- cn
- (app)/price-list/page.tsx
- roles/actions.ts
- SystemSettingsForm
- proxy.ts
- AboutHeroScene.tsx
- RichTextEditor.tsx
- permissions.ts
- CurrencyRates.tsx
- uploads.ts
- user-codes.ts
- PriceListBrowser.tsx
- graphify knowledge graph (graphify-out/)
- next.config.mjs
- postcss.config.mjs
- bcryptjs
- UPLOAD_DIR env
- BranchesMap.tsx
- DivarImportManager.tsx
- formatPersianNumber
- divar-import.ts
- purchase-requests-shared.ts
- AdminVerificationForm
- validation/purchase-requests.ts
- react
- admin.ts
- isTrustedOrigin
- buy-ads/page.tsx
- next
- BrandsManager.tsx
- car-types/actions.ts
- adminActionDenied
- AdKindTabs.tsx
- validation/system-settings.ts
- PurchaseRequestsManager
- lib/purchase-requests.ts
- user-car-extras.ts
- market-rates.ts
- validation/car-types.ts
- AdminShell.tsx
- catalog.ts
- admin/auth-actions.ts
- BuyAdDetailView.tsx
- AdPriceHistory.tsx
- buy-ads-shared.ts
- requests/page.tsx
- TeamMemberFormModal.tsx
- lib/admins.ts
- admins/actions.ts
- lib/buy-ads.ts
- adminActionDenied
- isTrustedOrigin
- CarMediaSlider.tsx
- BuyAdsManager
- currency.ts
- seed-locations.mjs
- validation/sponsors.ts
- [...path]/route.ts
- (app)/page.tsx
- validation/subscriptions.ts
- validation/profile.ts
- validation/admins.ts
- PriceMarket
- AdminsManager
- TeamMemberFormModal
- authenticate.ts
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `cn()` - 339 edges
2. `toPersianDigits()` - 288 edges
3. `react` - 230 edges
4. `next` - 172 edges
5. `lucide-react` - 164 edges
6. `formatPersianNumber()` - 85 edges
7. `prisma` - 77 edges
8. `isTrustedOrigin()` - 67 edges
9. `requireAdminAccess()` - 57 edges
10. `Toast()` - 54 edges

## Surprising Connections (you probably didn't know these)
- `graphify skill (project-local)` --conceptually_related_to--> `graphify knowledge graph (graphify-out/)`  [INFERRED]
  .claude/CLAUDE.md → CLAUDE.md
- `Persian RTL admin panel` --conceptually_related_to--> `Vazirmatn Persian font`  [INFERRED]
  README.md → src/fonts/Vazirmatn-OFL.txt
- `MILEAGE_OPTIONS` --calls--> `formatPersianNumber()`  [EXTRACTED]
  src/components/panel/buy-ads/BuyAdFilters.tsx → src/lib/utils.ts
- `year()` --calls--> `normalizeDigits()`  [EXTRACTED]
  src/lib/admin-buy-ads.ts → src/lib/validation/admin.ts
- `listBuyAdFormOptions()` --indirect_call--> `optionToRecord()`  [INFERRED]
  src/lib/buy-ads.ts → src/lib/options.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Admin auth defense-in-depth layers** — readme_requireadmin, readme_middleware, readme_rate_limit, readme_origin_check, readme_generic_login_error [EXTRACTED 1.00]
- **Prisma/MySQL data layer** — readme_prisma_schema, readme_init_migration, readme_seed, readme_prisma_singleton, readme_mysql [INFERRED 0.85]

## Communities (123 total, 7 thin omitted)

### Community 0 - "subscriptions/actions.ts"
Cohesion: 0.08
Nodes (54): cancelUserSubscriptionAction(), createSubscriptionPlanAction(), deleteSubscriptionPlanAction(), grantUserSubscriptionAction(), guardRequest(), parseId(), revalidateSubscriptionViews(), SubscriptionPlanActionResult (+46 more)

### Community 1 - "ProfileManager.tsx"
Cohesion: 0.06
Nodes (56): guardRequest(), ProfileActionResult, revalidateProfilePages(), updateProfileAction(), dynamic, faTime, metadata, PanelProfilePage() (+48 more)

### Community 2 - "VerificationManager.tsx"
Cohesion: 0.09
Nodes (42): AdminVerificationFormProps, DocDraft, IdentityDraft, PERSON_TYPE_ICONS, UserVerificationSectionProps, DocDraft, FieldError(), IdentityDraft (+34 more)

### Community 3 - "UserProfile.tsx"
Cohesion: 0.18
Nodes (22): CountPill(), ProfileSection(), ProfileSectionProps, SectionEmpty(), headlinePrice(), UserPriceTablePreview(), ContactChip(), daysSince() (+14 more)

### Community 4 - "admin-buy-ads.ts"
Cohesion: 0.13
Nodes (21): AdminBuyAdDetailPage(), dynamic, metadata, PageProps, ADMIN_BUY_AD_PAGE_SIZE, adminBuyAdDetailInclude, adminBuyAdInclude, AdminBuyAdRow (+13 more)

### Community 5 - "SearchableSelect"
Cohesion: 0.14
Nodes (21): AdsFilters(), PARAM_KEYS, normalize(), SearchableSelect(), commit(), onSearchKeyDown(), SearchableSelectOption, SearchableSelectProps (+13 more)

### Community 6 - "MyAdForm.tsx"
Cohesion: 0.13
Nodes (15): dynamic, EditAdPage(), metadata, useAdExtras(), FieldError(), inputClassName(), MyAdForm(), addRow() (+7 more)

### Community 7 - "CarOffersView.tsx"
Cohesion: 0.11
Nodes (32): dynamic, generateMetadata(), PageProps, PriceListCarPage(), CarOffersView(), requestTarget(), tierOptions(), CarOffersViewProps (+24 more)

### Community 8 - "BuyAdDetailManager.tsx"
Cohesion: 0.21
Nodes (21): AdminBuyAdActionResult, deleteAdminBuyAdAction(), deleteAdminBuyAdOfferAction(), guardRequest(), parseBigInt(), revalidateBuyAdPages(), setAdminBuyAdBiddingAction(), updateAd() (+13 more)

### Community 9 - "Admin authentication flow"
Cohesion: 0.05
Nodes (30): Persian RTL admin panel, AdminShell component, admins table, admin/auth-actions.ts login/logout Server Actions, AUTH_SECRET env, AUTH_SESSION_TTL_SECONDS env (default 28800), bcryptjs password hashing, /admin/dashboard (empty content area) (+22 more)

### Community 10 - "PriceTableManager.tsx"
Cohesion: 0.11
Nodes (26): CarTypeFormModalProps, CarTypesManagerProps, CarFormModalProps, CarsManager(), handleConfirmDelete(), handleCreateSuccess(), handleError(), handleUpdateSuccess() (+18 more)

### Community 11 - "lucide-react"
Cohesion: 0.16
Nodes (21): lucide-react, faDate, ModalState, ModalState, CarTypesTable(), CarTypesTableProps, DeleteTarget, UploadResult (+13 more)

### Community 12 - "colors/actions.ts"
Cohesion: 0.12
Nodes (28): ColorActionResult, ColorSimpleActionResult, createColorAction(), deleteColorAction(), DUPLICATE_NAME_RESULT, guardRequest(), isPrismaCode(), revalidateColorPages() (+20 more)

### Community 13 - "lib/user-cars.ts"
Cohesion: 0.09
Nodes (39): AdsFiltersProps, AdsFilterValues, AdsUserOption, AdsManagerProps, AdsTable(), AdsTableProps, AdStatusBadge(), AdStatusBadgeProps (+31 more)

### Community 14 - "panel-search.ts"
Cohesion: 0.16
Nodes (23): adDetailInclude, AdViewer, buildOrderBy(), buildWhere(), faDate, faShortDate, faTime, getAdDetail() (+15 more)

### Community 15 - "car-form/actions.ts"
Cohesion: 0.11
Nodes (29): createOptionAction(), deleteOptionAction(), guardRequest(), isPrismaCode(), OptionActionResult, OptionSimpleActionResult, revalidateOptionPages(), toggleOptionActiveAction() (+21 more)

### Community 16 - "PurchaseRequestButton.tsx"
Cohesion: 0.17
Nodes (18): clientIp(), loadPurchaseRequestLocationsAction(), submitPurchaseRequestAction(), SubmitPurchaseRequestResult, tooMany(), fieldClass(), FieldError(), groupCode() (+10 more)

### Community 17 - "otp.ts"
Cohesion: 0.19
Nodes (12): deliverOtpSms(), generateOtpCode(), hashOtp(), OTP_IS_PLACEHOLDER, OTP_LENGTH, OTP_MAX_ATTEMPTS, OTP_RESEND_SECONDS, OTP_TTL_SECONDS (+4 more)

### Community 18 - "PurchaseRequestDetailManager.tsx"
Cohesion: 0.17
Nodes (18): AdminPurchaseRequestPage(), dynamic, metadata, PageProps, CardTitle(), CodeChip(), groupCode(), PersonFlags() (+10 more)

### Community 19 - "lib/price-table.ts"
Cohesion: 0.09
Nodes (36): parseBigInt(), saveUserPriceTableAction(), AdminUserPriceTablePage(), dynamic, metadata, PageProps, guardRequest(), parseBigInt() (+28 more)

### Community 20 - "lib/system-settings.ts"
Cohesion: 0.11
Nodes (29): saveSystemSettingsAction(), SystemSettingsActionResult, AdminSettingsPage(), dynamic, metadata, ContactField, ContactValues, SettingsProvinceOption (+21 more)

### Community 21 - "MyPriceTableManager.tsx"
Cohesion: 0.12
Nodes (30): borderFor(), Drafts, duplicateTierKeys(), emptyDraft(), emptyTier(), ErrorText(), FILTERS, inputBase (+22 more)

### Community 22 - "normalizeDigits"
Cohesion: 0.18
Nodes (16): BUY_AD_DESCRIPTION_MAX, BUY_AD_OFFER_MAX_DIGITS, MILEAGE_MAX, isValidTierYear(), normalizeYear(), normalizeDigits(), BuyAdInput, buyAdSchema (+8 more)

### Community 23 - "team/page.tsx"
Cohesion: 0.50
Nodes (4): AdminTeamPage(), dynamic, metadata, listTeamMembers()

### Community 24 - "(panel)/price-table/page.tsx"
Cohesion: 0.18
Nodes (18): guardRequest(), parseBigInt(), PriceTableBulkResult, PriceTableFilteredBulkResult, PriceTableToggleResult, revalidatePriceTablePages(), setCarsPriceTableAction(), setFilteredCarsPriceTableAction() (+10 more)

### Community 25 - "prisma.ts"
Cohesion: 0.19
Nodes (12): @prisma/client, server-only, BranchWithPlace, globalForPrisma, prisma, PublicSponsor, SPONSOR_ORDER_BY, PublicTeamMember (+4 more)

### Community 26 - "buy/actions.ts"
Cohesion: 0.09
Nodes (43): dynamic, GET(), BuyAdActionResult, BuyAdOffersResult, BuyAdSimpleResult, deleteBuyAdAction(), findBiddableAd(), guardRequest() (+35 more)

### Community 27 - "search/page.tsx"
Cohesion: 0.22
Nodes (14): dynamic, filtersToQuery(), metadata, PanelSearchPage(), parseFilters(), SearchParams, single(), SearchFilters() (+6 more)

### Community 28 - "SaleAdFormModal.tsx"
Cohesion: 0.15
Nodes (19): FieldError(), inputClassName(), nextKey(), SaleAdFormModal(), addRow(), TermRow, AdExtraFieldsProps, AdFieldTheme (+11 more)

### Community 29 - "price-table-shared.ts"
Cohesion: 0.09
Nodes (31): CurrencyToggleProps, Draft, DEFAULT_PRICE_TABLE_CURRENCY, PriceCurrency, countPriceListSellers(), PriceListCarDetail, SellerPriceListRow, comparePriceColumns() (+23 more)

### Community 30 - "cars/actions.ts"
Cohesion: 0.16
Nodes (22): CarActionResult, CarSimpleActionResult, createCarAction(), deleteCarAction(), getCarDescriptionAction(), guardRequest(), isPrismaCode(), STALE_RELATION_RESULT (+14 more)

### Community 31 - "sale-ads/actions.ts"
Cohesion: 0.13
Nodes (44): createUserCarAction(), deleteUserCarAction(), guardRequest(), isPrismaCode(), parseBigInt(), PRICE_CHANGE_SOURCE, revalidateUserPages(), toggleUserCarActiveAction() (+36 more)

### Community 32 - "cars/page.tsx"
Cohesion: 0.24
Nodes (18): AdminBrandsPage(), dynamic, metadata, AdminCarsPage(), dynamic, metadata, AdminPriceTablePage(), BrandsStatusFilter (+10 more)

### Community 33 - "price-list.ts"
Cohesion: 0.20
Nodes (23): CarInfoRow, carInfoSelect, compareDigitPrices(), compareOffers(), getPriceListCarDetail(), groupByColumn(), jalaliDate, listPriceListRows() (+15 more)

### Community 34 - "sale-terms/actions.ts"
Cohesion: 0.16
Nodes (23): createSaleTermAction(), deleteSaleTermAction(), guardRequest(), parseId(), SaleTermActionResult, SaleTermSimpleActionResult, toggleSaleTermActiveAction(), updateSaleTermAction() (+15 more)

### Community 35 - "PanelShell.tsx"
Cohesion: 0.10
Nodes (30): PanelAppLayout(), PanelSectionLayout(), viewport, ConsultationFab(), DollarTicker(), activeDockKey(), PAGE_TITLES, PANEL_NAV_ITEMS (+22 more)

### Community 36 - "guards.ts"
Cohesion: 0.12
Nodes (20): AdminPendingAdsPage(), dynamic, metadata, AdminForbiddenPage(), dynamic, metadata, AdminPurchaseRequestsIndex(), AdminSponsorsPage() (+12 more)

### Community 37 - "ContactView.tsx"
Cohesion: 0.12
Nodes (26): BranchMapPoint, BranchCard(), BranchesMap, BranchesSection(), pad2(), useIsRailLayout(), base, IconProps (+18 more)

### Community 38 - "admin/auth-actions.ts"
Cohesion: 0.20
Nodes (16): ADMIN_SESSION_COOKIE, DEFAULT_SESSION_TTL_SECONDS, getSessionTtlSeconds(), PASSWORD_HASH_ROUNDS, USER_SESSION_COOKIE, AdminSessionPayload, audienceMatches(), createSessionToken() (+8 more)

### Community 39 - "BuyAdsManager.tsx"
Cohesion: 0.17
Nodes (18): BuyAdsFilters(), BuyAdsFiltersProps, Segmented(), BuyAdsManagerProps, BuyAdsTableProps, AdminBuyAdListResult, ADMIN_BUY_AD_FILTER_DEFAULTS, ADMIN_BUY_AD_PARAM_KEYS (+10 more)

### Community 40 - "getCurrentUser"
Cohesion: 0.12
Nodes (27): AdDetailPage(), dynamic, metadata, dynamic, metadata, PageProps, PanelPriceListPage(), StatTile() (+19 more)

### Community 41 - "sponsors/actions.ts"
Cohesion: 0.15
Nodes (27): createSponsorAction(), deleteSponsorAction(), guardRequest(), nextSortOrder(), parseId(), reorderSponsorsAction(), revalidateSponsorPages(), SponsorActionResult (+19 more)

### Community 42 - "brands/actions.ts"
Cohesion: 0.12
Nodes (28): BrandActionResult, BrandSimpleActionResult, createBrandAction(), deleteBrandAction(), guardRequest(), isPrismaCode(), toggleBrandActiveAction(), updateBrandAction() (+20 more)

### Community 43 - "users/[id]/page.tsx"
Cohesion: 0.15
Nodes (16): AdminUserProfilePage(), dynamic, metadata, PageProps, PUBLIC_AD_WHERE, PUBLIC_SELLER_WHERE, PublicSeller, PublicSellerProfile (+8 more)

### Community 44 - "ads/page.tsx"
Cohesion: 0.16
Nodes (16): AdminAllAdsPage(), dynamic, metadata, PageProps, SearchParams, single(), toBigIntOrNull(), AdsManager() (+8 more)

### Community 45 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 47 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, autoprefixer@^10.4.20, postcss@^8.4.49, tailwindcss@^3.4.17, @types/leaflet@^1.9.12, @types/node@^20.17.10, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 48 - "team/actions.ts"
Cohesion: 0.17
Nodes (25): createTeamMemberAction(), deleteTeamMemberAction(), guardRequest(), nextSortOrder(), parseId(), PHOTO_REQUIRED, reorderTeamMembersAction(), revalidateTeamPages() (+17 more)

### Community 49 - "BranchFormModal.tsx"
Cohesion: 0.08
Nodes (46): BranchActionResult, BranchReorderResult, BranchSimpleActionResult, createBranchAction(), deleteBranchAction(), guardRequest(), parseId(), placeError() (+38 more)

### Community 50 - "panel/auth-actions.ts"
Cohesion: 0.15
Nodes (22): getClientIp(), logoutUserAction(), minutes(), requestOtpAction(), RequestOtpActionResult, verifyOtpAction(), VerifyOtpActionResult, fieldClass() (+14 more)

### Community 51 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, clsx@^2.1.1, jose@^6.2.12, lucide-react@^0.469.0, next@^16.4.6, prisma@^7.10.1, @prisma/client@^6.19.3, react@^19.3.1 (+17 more)

### Community 52 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, db:deploy, db:generate, db:hash-user-passwords, db:migrate, db:seed, db:seed:locations (+5 more)

### Community 53 - "panel-search-shared.ts"
Cohesion: 0.10
Nodes (31): AdDetailViewProps, DEFAULTS, SearchFiltersProps, SORTS, buildQuery(), fieldOptions(), UrlFilterBar(), applyAdvanced() (+23 more)

### Community 54 - "cn"
Cohesion: 0.09
Nodes (33): react-dom, AdminFormModal(), FieldError(), inputClassName(), BranchesTable(), ItemDraft, OptionsTable(), typeLabel() (+25 more)

### Community 55 - "(app)/price-list/page.tsx"
Cohesion: 0.17
Nodes (18): PlateGlyph(), PriceMarketIcon(), content(), PriceMarketTabsProps, TabBadge, MyPriceTableManagerProps, PriceTableMarketEditorProps, Visibility (+10 more)

### Community 56 - "roles/actions.ts"
Cohesion: 0.24
Nodes (16): createRoleAction(), deleteRoleAction(), DUPLICATE_NAME, guardRequest(), isUniqueViolation(), parseId(), revalidate(), RoleActionResult (+8 more)

### Community 57 - "SystemSettingsForm"
Cohesion: 0.29
Nodes (11): ContactInput(), inputClassName(), pickContact(), SettingCard(), SystemSettingsForm(), clearError(), handleSubmit(), setContactField() (+3 more)

### Community 58 - "proxy.ts"
Cohesion: 0.19
Nodes (10): isPublicPanelPath(), PANEL_HOME, PUBLIC_PANEL_PATTERNS, AREAS, config, isPassthrough(), PASSTHROUGH_PREFIXES, ProtectedArea (+2 more)

### Community 59 - "AboutHeroScene.tsx"
Cohesion: 0.12
Nodes (22): metadata, PageProps, PanelContactPage(), AboutHeroScene(), Building, buildSkyline(), Car(), SKYLINE (+14 more)

### Community 60 - "RichTextEditor.tsx"
Cohesion: 0.12
Nodes (18): @tiptap/extension-table@^3.34.0, @tiptap/extension-text-align@^3.34.0, @tiptap/extension-text-style@^3.34.0, @tiptap/react@^3.34.0, @tiptap/extension-table, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/react (+10 more)

### Community 61 - "permissions.ts"
Cohesion: 0.21
Nodes (14): AdminFormModalProps, AdminsManagerProps, AttentionItem, CatalogItem, PERMISSION_ICONS, PermissionChipsProps, RoleFormModalProps, RolesManagerProps (+6 more)

### Community 62 - "CurrencyRates.tsx"
Cohesion: 0.19
Nodes (14): ChangePill(), CountdownRing(), CURRENCIES, CurrencyRates(), CurrencyRatesProps, Flash, formatJalali(), formatRial() (+6 more)

### Community 63 - "uploads.ts"
Cohesion: 0.10
Nodes (26): dynamic, fail(), POST(), RouteContext, runtime, dynamic, GET(), notFound() (+18 more)

### Community 64 - "user-codes.ts"
Cohesion: 0.19
Nodes (11): dynamic, metadata, PanelSellersPage(), hueOf(), sellerInitials(), SellerMonogram(), SellerHeaderProps, DirectorySeller (+3 more)

### Community 65 - "PriceListBrowser.tsx"
Cohesion: 0.29
Nodes (7): HorizontalScroller(), carHref(), hasAnyPrice(), PriceListBrowser(), openRow(), ProgressiveListMore(), useProgressiveList()

### Community 66 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.33
Nodes (4): graphify skill (project-local), GRAPH_REPORT.md, graphify knowledge graph (graphify-out/), graphify-out/wiki/index.md

### Community 69 - "bcryptjs"
Cohesion: 0.40
Nodes (3): bcryptjs@^3.0.3, prisma, bcryptjs

### Community 72 - "BranchesMap.tsx"
Cohesion: 0.20
Nodes (21): BranchesMap(), BranchesMapProps, escapeHtml(), createMap(), hasNeshanKey, injectOnce(), IRAN_CENTER, IRAN_ZOOM (+13 more)

### Community 73 - "DivarImportManager.tsx"
Cohesion: 0.14
Nodes (26): DivarImportBatchResult, DivarScanBrand, DivarScanResult, guardRequest(), importDivarBatchAction(), scanDivarDataAction(), AdminCarImportPage(), dynamic (+18 more)

### Community 74 - "formatPersianNumber"
Cohesion: 0.06
Nodes (59): next, AdminDashboardPage(), dynamic, greetingFor(), metadata, jetbrainsMono, metadata, vazirmatn (+51 more)

### Community 76 - "divar-import.ts"
Cohesion: 0.24
Nodes (10): CarTypeRef, childrenOf(), cleanKey(), DIVAR_DATA_PATH, DivarBrand, DivarCar, DivarNode, ExistingBrandRef (+2 more)

### Community 77 - "purchase-requests-shared.ts"
Cohesion: 0.16
Nodes (24): jalaliDay, PERIODS, PurchaseRequestsFiltersProps, PurchaseRequestsManagerProps, AdminPurchaseRequestPage, ADMIN_PURCHASE_REQUEST_FILTER_DEFAULTS, ADMIN_PURCHASE_REQUEST_PARAM_KEYS, ADMIN_PURCHASE_REQUEST_SORT_LABELS (+16 more)

### Community 78 - "AdminVerificationForm"
Cohesion: 0.28
Nodes (8): AdminVerificationForm(), chooseFile(), handleSubmit(), removeDoc(), updateDoc(), FieldError(), inputClassName(), newDoc()

### Community 79 - "validation/purchase-requests.ts"
Cohesion: 0.16
Nodes (13): PURCHASE_REQUEST_DESCRIPTION_MAX, PURCHASE_REQUEST_NAME_MAX, PURCHASE_REQUEST_NOTE_MAX, adminNoteSchema, descriptionSchema, field(), guestSchema, ParsedPurchaseRequestForm (+5 more)

### Community 80 - "react"
Cohesion: 0.06
Nodes (22): react, AdminLoginPage(), LOGIN_HIGHLIGHTS, metadata, AdminLogo(), AdminLogoProps, LoginForm(), handleSubmit() (+14 more)

### Community 81 - "admin.ts"
Cohesion: 0.15
Nodes (15): zod@^4.6.5, zod, PASSWORD_MIN_LENGTH, AdminLoginInput, adminLoginSchema, normalizePhone(), COMPANY_NAME_MAX_LENGTH, IRANIAN_MOBILE_REGEX (+7 more)

### Community 82 - "isTrustedOrigin"
Cohesion: 0.16
Nodes (21): adminSubmitVerificationAction(), AdminSubmitVerificationResult, revalidateVerificationPages(), reviewVerificationAction(), ReviewVerificationResult, submitVerificationAction(), SubmitVerificationResult, dynamic (+13 more)

### Community 83 - "buy-ads/page.tsx"
Cohesion: 0.18
Nodes (10): AdminBuyAdsPage(), dynamic, metadata, PageProps, getAdminBuyAdCounts(), getAdminBuyAdFilterOptions(), parseAdminBuyAdFilters(), year() (+2 more)

### Community 84 - "next"
Cohesion: 0.10
Nodes (34): dynamic, EditBuyAdPage(), metadata, dynamic, metadata, NewBuyAdDetailsPage(), dynamic, metadata (+26 more)

### Community 85 - "BrandsManager.tsx"
Cohesion: 0.24
Nodes (9): BrandFormModal(), BrandFormModalProps, inputClassName(), BrandsManagerProps, ModalState, STATUS_FILTERS, BrandsTable(), BrandsTableProps (+1 more)

### Community 86 - "car-types/actions.ts"
Cohesion: 0.16
Nodes (22): CarTypeActionResult, CarTypeSimpleActionResult, createCarTypeAction(), deleteCarTypeAction(), guardRequest(), isPrismaCode(), updateCarTypeAction(), AdminCarTypesPage() (+14 more)

### Community 87 - "adminActionDenied"
Cohesion: 0.12
Nodes (34): createUserAction(), deleteUserAction(), findUsersByCodeAction(), guardRequest(), revalidateCollaboratorContent(), toggleUserActiveAction(), toggleUserCollaborateAction(), updateUserAction() (+26 more)

### Community 88 - "AdKindTabs.tsx"
Cohesion: 0.18
Nodes (13): framer-motion@^11.15.0, framer-motion, dynamic, MyAdsTabsLayout(), dynamic, SearchTabsLayout(), AdKind, AdKindTabs() (+5 more)

### Community 89 - "validation/system-settings.ts"
Cohesion: 0.24
Nodes (11): applyCoordsText(), formatGeoPoint(), parseGeoPoint(), asciiDigits(), asUrl(), hostIs(), normalizeHandleLink(), normalizeWhatsapp() (+3 more)

### Community 90 - "PurchaseRequestsManager"
Cohesion: 0.18
Nodes (12): Chip(), PurchaseRequestsFilters(), apply(), applyPeriod(), Segmented(), buildPageList(), groupCode(), PageLink() (+4 more)

### Community 91 - "lib/purchase-requests.ts"
Cohesion: 0.08
Nodes (35): AdminPurchaseRequestsPage(), dynamic, generateMetadata(), PageProps, toAudience(), div(), jalaliToGregorian(), parseJalaliDate() (+27 more)

### Community 92 - "user-car-extras.ts"
Cohesion: 0.24
Nodes (10): AD_IMAGE_MAX_COUNT, AD_OPTION_NUMBER_MAX, AD_OPTION_TEXT_MAX, foldNumber(), AdImagePlan, AdOptionRow, parseJson(), planImages() (+2 more)

### Community 93 - "market-rates.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), dynamic, metadata, PanelDashboardPage(), SearchAdsCard(), DASHBOARD_ENABLED, fetchFromSource() (+8 more)

### Community 94 - "validation/car-types.ts"
Cohesion: 0.19
Nodes (12): carTypeCoreSchema, CarTypeFormValues, fallbackSlug(), ParsedCarTypeForm, ParsedCarTypeFormFailure, ParsedCarTypeFormSuccess, resolveSlug(), slugify() (+4 more)

### Community 95 - "AdminShell.tsx"
Cohesion: 0.15
Nodes (19): AdminPanelLayout(), ActiveNavInfo, ADMIN_NAV_GROUPS, AdminNavBadges, AdminNavGroup, AdminNavItem, AdminSubNavItem, findActiveNavItem() (+11 more)

### Community 96 - "catalog.ts"
Cohesion: 0.23
Nodes (12): dynamic, GET(), idOrNull(), getCurrentAdmin(), CarChoiceRow, carChoiceSelect, carOrder, listBrandCarChoices() (+4 more)

### Community 97 - "admin/auth-actions.ts"
Cohesion: 0.19
Nodes (15): getClientIp(), LoginActionResult, loginAdminAction(), logoutAdminAction(), Bucket, buckets, checkRateLimit(), prune() (+7 more)

### Community 98 - "BuyAdDetailView.tsx"
Cohesion: 0.12
Nodes (40): BuyAdsTable(), ColorsTable(), ColorsTableProps, ColorSwatch(), ColorSwatchProps, addFiles(), AdDetailView(), PriceEquivalent() (+32 more)

### Community 99 - "AdPriceHistory.tsx"
Cohesion: 0.29
Nodes (8): AdPriceHistory(), percent(), PriceHistoryPanel(), formatCompact(), PAD, PriceHistoryChart(), PriceHistoryChartProps, SearchPricePoint

### Community 100 - "buy-ads-shared.ts"
Cohesion: 0.09
Nodes (30): BuyAdCardProps, BuyAdDetailViewProps, BuyAdFilters(), BuyAdFiltersProps, MILEAGE_OPTIONS, SORTS, BuyAdOffersPanelProps, MyBuyAdCardProps (+22 more)

### Community 101 - "requests/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, metadata, MyPurchaseRequestsPage(), listMyPurchaseRequests()

### Community 102 - "TeamMemberFormModal.tsx"
Cohesion: 0.21
Nodes (10): TeamMemberFormModalProps, TeamTableProps, TeamMemberRecord, ParsedTeamMemberForm, TEAM_BIO_MAX_LENGTH, TEAM_NAME_MAX_LENGTH, TEAM_POSITION_MAX_LENGTH, TEAM_SORT_ORDER_MAX (+2 more)

### Community 103 - "lib/admins.ts"
Cohesion: 0.18
Nodes (14): AdminAdminsPage(), dynamic, metadata, AdminRolesPage(), dynamic, metadata, ADMIN_ORDER_BY, adminRecordSelect (+6 more)

### Community 104 - "admins/actions.ts"
Cohesion: 0.29
Nodes (17): ActionError, AdminActionResult, AdminSimpleActionResult, createAdminAction(), deleteAdminAction(), DUPLICATE_PHONE, guardRequest(), isLastActiveRoot() (+9 more)

### Community 105 - "lib/buy-ads.ts"
Cohesion: 0.10
Nodes (32): BuyAdDetailPage(), dynamic, metadata, BuyAdsSearchPage(), dynamic, metadata, SearchParams, LiveClock() (+24 more)

### Community 106 - "adminActionDenied"
Cohesion: 0.13
Nodes (25): addCarImageAction(), CarImageActionResult, CarImageSimpleActionResult, deleteCarImageAction(), deleteCarVideoAction(), guardRequest(), CarImagesPage(), dynamic (+17 more)

### Community 107 - "isTrustedOrigin"
Cohesion: 0.38
Nodes (9): PurchaseRequestActionResult, revalidateRequests(), savePurchaseRequestNoteAction(), setPurchaseRequestStatusAction(), authorizeAdminAction(), savePurchaseRequestNote(), setPurchaseRequestStatus(), isPurchaseRequestStatus() (+1 more)

### Community 108 - "CarMediaSlider.tsx"
Cohesion: 0.36
Nodes (5): CarMediaSlider(), CarMediaSliderProps, MediaViewer(), slideOffset(), CarMediaItem

### Community 109 - "BuyAdsManager"
Cohesion: 0.33
Nodes (9): setAdminBuyAdActiveAction(), buildPageList(), BuyAdsManager(), handleConfirmDelete(), handleToggleActive(), handleToggleBidding(), patchAd(), showToast() (+1 more)

### Community 110 - "currency.ts"
Cohesion: 0.17
Nodes (19): createBuyAdAction(), updateBuyAdAction(), validateReferences(), CurrencyToggle(), BuyAdForm(), handleSubmit(), BuyAdFormColor, digitsToAscii() (+11 more)

### Community 111 - "seed-locations.mjs"
Cohesion: 0.27
Nodes (7): assertDevelopmentEnvironment(), DEV_ADMIN, DATA_DIR, readRows(), seedLocations(), unquote(), main()

### Community 112 - "validation/sponsors.ts"
Cohesion: 0.25
Nodes (6): MAX_IMAGE_SIZE_BYTES, ParsedSponsorForm, SPONSOR_NAME_MAX_LENGTH, SPONSOR_SORT_ORDER_MAX, SponsorFormValues, sponsorSchema

### Community 113 - "[...path]/route.ts"
Cohesion: 0.33
Nodes (10): buildHeaders(), dynamic, GET(), HEAD(), lookup(), notFound(), parseRange(), RouteContext (+2 more)

### Community 114 - "(app)/page.tsx"
Cohesion: 0.29
Nodes (8): metadata, PageProps, PanelLoginPage(), PanelLogo(), PanelLogoProps, SIZES, safePanelNext(), listActiveSponsors()

### Community 115 - "validation/subscriptions.ts"
Cohesion: 0.29
Nodes (9): SUBSCRIPTION_MAX_MONTHS, SUBSCRIPTION_PRICE_MAX_DIGITS, field(), firstErrors(), grantSubscriptionSchema, parseGrantSubscriptionForm(), parseSubscriptionPlanForm(), SubscriptionPlanInput (+1 more)

### Community 116 - "validation/profile.ts"
Cohesion: 0.24
Nodes (7): isValidCompanyNationalId(), isValidNationalCode(), optionalDigits(), ProfileUpdateInput, profileUpdateSchema, companyNameSchema, readIdentity()

### Community 117 - "validation/admins.ts"
Cohesion: 0.22
Nodes (8): FieldErrors, AdminFormInput, emailSchema, idSchema, nameSchema, RoleFormInput, roleSchema, text()

### Community 118 - "PriceMarket"
Cohesion: 0.38
Nodes (7): UserPriceTablePreviewProps, UserProfileProps, PriceMarket, RecentPriceTableEntryRecord, ResolvedTarget, MyPurchaseRequestRecord, PurchaseRequestPriceLine

### Community 119 - "AdminsManager"
Cohesion: 0.47
Nodes (6): AdminsManager(), handleDelete(), handleToggleActive(), showToast(), initials(), Stat()

### Community 120 - "TeamMemberFormModal"
Cohesion: 0.40
Nodes (5): inputClassName(), TeamMemberFormModal(), clearError(), handleFileChange(), handleSubmit()

### Community 121 - "authenticate.ts"
Cohesion: 0.60
Nodes (4): authenticateAdmin(), consumeTiming(), DUMMY_PASSWORD_HASH, verifyPassword()

## Ambiguous Edges - Review These
- `OptionType enum (options.type)` → `options.type enum (text, number, select, checkbox)`  [AMBIGUOUS]
  SCHEMA_REVIEW.md · relation: conceptually_related_to

## Knowledge Gaps
- **20 isolated node(s):** `Luxury Performance Car Branding`, `Hero Car Image`, `graphify skill (project-local)`, `GRAPH_REPORT.md`, `graphify-out/wiki/index.md` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 735 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `toPersianDigits()` connect `BuyAdDetailView.tsx` to `subscriptions/actions.ts`, `ProfileManager.tsx`, `VerificationManager.tsx`, `UserProfile.tsx`, `SearchableSelect`, `MyAdForm.tsx`, `CarOffersView.tsx`, `BuyAdDetailManager.tsx`, `PriceTableManager.tsx`, `lucide-react`, `colors/actions.ts`, `lib/user-cars.ts`, `car-form/actions.ts`, `PurchaseRequestButton.tsx`, `PurchaseRequestDetailManager.tsx`, `lib/price-table.ts`, `lib/system-settings.ts`, `MyPriceTableManager.tsx`, `normalizeDigits`, `(panel)/price-table/page.tsx`, `buy/actions.ts`, `search/page.tsx`, `SaleAdFormModal.tsx`, `price-table-shared.ts`, `sale-ads/actions.ts`, `sale-terms/actions.ts`, `PanelShell.tsx`, `guards.ts`, `ContactView.tsx`, `BuyAdsManager.tsx`, `getCurrentUser`, `sponsors/actions.ts`, `brands/actions.ts`, `ads/page.tsx`, `team/actions.ts`, `BranchFormModal.tsx`, `panel/auth-actions.ts`, `panel-search-shared.ts`, `cn`, `(app)/price-list/page.tsx`, `roles/actions.ts`, `SystemSettingsForm`, `AboutHeroScene.tsx`, `permissions.ts`, `CurrencyRates.tsx`, `user-codes.ts`, `PriceListBrowser.tsx`, `DivarImportManager.tsx`, `formatPersianNumber`, `purchase-requests-shared.ts`, `AdminVerificationForm`, `react`, `isTrustedOrigin`, `next`, `BrandsManager.tsx`, `car-types/actions.ts`, `adminActionDenied`, `AdKindTabs.tsx`, `PurchaseRequestsManager`, `user-car-extras.ts`, `market-rates.ts`, `AdminShell.tsx`, `AdPriceHistory.tsx`, `buy-ads-shared.ts`, `requests/page.tsx`, `TeamMemberFormModal.tsx`, `adminActionDenied`, `CarMediaSlider.tsx`, `BuyAdsManager`, `currency.ts`, `validation/profile.ts`, `AdminsManager`, `TeamMemberFormModal`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **What connects `Luxury Performance Car Branding`, `Hero Car Image`, `graphify skill (project-local)` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `subscriptions/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08438228438228439 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `subscriptions/actions.ts`, `ProfileManager.tsx`, `VerificationManager.tsx`, `UserProfile.tsx`, `SearchableSelect`, `MyAdForm.tsx`, `CarOffersView.tsx`, `BuyAdDetailManager.tsx`, `PriceTableManager.tsx`, `lucide-react`, `colors/actions.ts`, `lib/user-cars.ts`, `car-form/actions.ts`, `PurchaseRequestButton.tsx`, `PurchaseRequestDetailManager.tsx`, `lib/system-settings.ts`, `MyPriceTableManager.tsx`, `buy/actions.ts`, `search/page.tsx`, `SaleAdFormModal.tsx`, `cars/actions.ts`, `sale-terms/actions.ts`, `PanelShell.tsx`, `ContactView.tsx`, `BuyAdsManager.tsx`, `getCurrentUser`, `sponsors/actions.ts`, `brands/actions.ts`, `ads/page.tsx`, `BranchFormModal.tsx`, `panel/auth-actions.ts`, `panel-search-shared.ts`, `(app)/price-list/page.tsx`, `roles/actions.ts`, `SystemSettingsForm`, `AboutHeroScene.tsx`, `RichTextEditor.tsx`, `permissions.ts`, `CurrencyRates.tsx`, `user-codes.ts`, `PriceListBrowser.tsx`, `BranchesMap.tsx`, `DivarImportManager.tsx`, `formatPersianNumber`, `purchase-requests-shared.ts`, `AdminVerificationForm`, `react`, `next`, `BrandsManager.tsx`, `car-types/actions.ts`, `adminActionDenied`, `AdKindTabs.tsx`, `PurchaseRequestsManager`, `market-rates.ts`, `AdminShell.tsx`, `BuyAdDetailView.tsx`, `AdPriceHistory.tsx`, `buy-ads-shared.ts`, `requests/page.tsx`, `TeamMemberFormModal.tsx`, `lib/buy-ads.ts`, `adminActionDenied`, `CarMediaSlider.tsx`, `BuyAdsManager`, `currency.ts`, `(app)/page.tsx`, `AdminsManager`, `TeamMemberFormModal`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `ProfileManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05924978687127025 - nodes in this community are weakly interconnected._
- **Why does `next` connect `formatPersianNumber` to `subscriptions/actions.ts`, `ProfileManager.tsx`, `VerificationManager.tsx`, `UserProfile.tsx`, `admin-buy-ads.ts`, `SearchableSelect`, `MyAdForm.tsx`, `CarOffersView.tsx`, `BuyAdDetailManager.tsx`, `PriceTableManager.tsx`, `lucide-react`, `colors/actions.ts`, `lib/user-cars.ts`, `car-form/actions.ts`, `PurchaseRequestButton.tsx`, `PurchaseRequestDetailManager.tsx`, `lib/price-table.ts`, `lib/system-settings.ts`, `team/page.tsx`, `(panel)/price-table/page.tsx`, `buy/actions.ts`, `search/page.tsx`, `cars/actions.ts`, `sale-ads/actions.ts`, `cars/page.tsx`, `sale-terms/actions.ts`, `PanelShell.tsx`, `guards.ts`, `ContactView.tsx`, `admin/auth-actions.ts`, `BuyAdsManager.tsx`, `getCurrentUser`, `sponsors/actions.ts`, `brands/actions.ts`, `users/[id]/page.tsx`, `ads/page.tsx`, `package.json`, `team/actions.ts`, `BranchFormModal.tsx`, `panel/auth-actions.ts`, `dependencies`, `panel-search-shared.ts`, `cn`, `(app)/price-list/page.tsx`, `roles/actions.ts`, `proxy.ts`, `AboutHeroScene.tsx`, `uploads.ts`, `user-codes.ts`, `PriceListBrowser.tsx`, `DivarImportManager.tsx`, `purchase-requests-shared.ts`, `react`, `isTrustedOrigin`, `buy-ads/page.tsx`, `next`, `car-types/actions.ts`, `adminActionDenied`, `AdKindTabs.tsx`, `lib/purchase-requests.ts`, `market-rates.ts`, `AdminShell.tsx`, `catalog.ts`, `admin/auth-actions.ts`, `BuyAdDetailView.tsx`, `buy-ads-shared.ts`, `requests/page.tsx`, `lib/admins.ts`, `admins/actions.ts`, `lib/buy-ads.ts`, `adminActionDenied`, `isTrustedOrigin`, `currency.ts`, `[...path]/route.ts`, `(app)/page.tsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `OptionType enum (options.type)` and `options.type enum (text, number, select, checkbox)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._