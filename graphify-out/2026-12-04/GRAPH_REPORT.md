# Graph Report - khodroyab  (2026-12-03)

## Corpus Check
- 405 files · ~279,123 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .example 1, (none) 1, .toml 1)

## Summary
- 2818 nodes · 9649 edges · 113 communities (106 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.85)
- Token cost: 188,738 input · 0 output

## Graph Freshness
- Built from commit: `435b04ac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- subscriptions/actions.ts
- ProfileManager.tsx
- VerificationManager.tsx
- UserProfile.tsx
- admin-buy-ads.ts
- SearchableSelect
- lib/options.ts
- CarOffersView.tsx
- BuyAdDetailManager.tsx
- Admin authentication flow
- PriceTableManager.tsx
- ThemeSwitch.tsx
- colors/actions.ts
- AdsManager.tsx
- panel-search.ts
- car-form/actions.ts
- AdDetailView.tsx
- panel/auth-actions.ts
- PurchaseRequestDetailManager.tsx
- lib/price-table.ts
- lib/system-settings.ts
- MyPriceTableManager.tsx
- normalizeDigits
- TeamManager.tsx
- buy/actions.ts
- app/layout.tsx
- BuyAdOffersPanel.tsx
- search/page.tsx
- SaleAdFormModal.tsx
- price-table-shared.ts
- cars/actions.ts
- sale-ads/actions.ts
- catalog.ts
- price-list.ts
- removeUpload
- PanelShell.tsx
- prisma.ts
- ContactView.tsx
- admin/auth-actions.ts
- BuyAdsManager.tsx
- price-list/[carId]/page.tsx
- sponsors/actions.ts
- brands/actions.ts
- user-codes.ts
- VerificationManager
- compilerOptions
- Luxury Performance Car Branding
- package.json
- team/actions.ts
- BranchFormModal.tsx
- (app)/page.tsx
- dependencies
- scripts
- SearchFilters.tsx
- cn
- (app)/price-list/page.tsx
- rich-text.ts
- SystemSettingsForm.tsx
- proxy.ts
- AboutHeroScene.tsx
- RichTextEditor.tsx
- tailwindcss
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
- verification-submission.ts
- buy-ads/page.tsx
- next
- SponsorsMarquee.tsx
- car-types/actions.ts
- adminActionDenied
- AdKindTabs.tsx
- MyBuyAdsManager.tsx
- PurchaseRequestsManager
- lib/purchase-requests.ts
- CarTypesManager
- market-rates.ts
- validation/car-types.ts
- AdminShell.tsx
- cars/route.ts
- admin/auth-actions.ts
- BuyAdDetailView.tsx
- AdPriceHistory.tsx
- buy-ads-shared.ts
- requests/page.tsx
- TeamMemberFormModal.tsx
- lib/user-cars.ts
- admins/actions.ts
- lib/buy-ads.ts
- adminActionDenied
- isTrustedOrigin
- CarMediaSlider.tsx
- BuyAdsManager
- BuyAdForm.tsx
- @tiptap/extension-text-align
- validation/brands.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 339 edges
2. `toPersianDigits()` - 288 edges
3. `react` - 230 edges
4. `next` - 172 edges
5. `lucide-react` - 164 edges
6. `formatPersianNumber()` - 85 edges
7. `prisma` - 76 edges
8. `isTrustedOrigin()` - 67 edges
9. `requireAdminAccess()` - 57 edges
10. `Toast()` - 54 edges

## Surprising Connections (you probably didn't know these)
- `graphify skill (project-local)` --conceptually_related_to--> `graphify knowledge graph (graphify-out/)`  [INFERRED]
  .claude/CLAUDE.md → CLAUDE.md
- `Persian RTL admin panel` --conceptually_related_to--> `Vazirmatn Persian font`  [INFERRED]
  README.md → src/fonts/Vazirmatn-OFL.txt
- `AdminAllAdsPage()` --indirect_call--> `saleTermToRecord()`  [INFERRED]
  src/app/admin/(panel)/ads/page.tsx → src/lib/sale-terms.ts
- `AdminAllAdsPage()` --indirect_call--> `userCarToRecord()`  [INFERRED]
  src/app/admin/(panel)/ads/page.tsx → src/lib/user-cars.ts
- `AdminBrandsPage()` --indirect_call--> `brandToRecord()`  [INFERRED]
  src/app/admin/(panel)/brands/page.tsx → src/lib/brands.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Admin auth defense-in-depth layers** — readme_requireadmin, readme_middleware, readme_rate_limit, readme_origin_check, readme_generic_login_error [EXTRACTED 1.00]
- **Prisma/MySQL data layer** — readme_prisma_schema, readme_init_migration, readme_seed, readme_prisma_singleton, readme_mysql [INFERRED 0.85]

## Communities (113 total, 7 thin omitted)

### Community 0 - "subscriptions/actions.ts"
Cohesion: 0.08
Nodes (58): cancelUserSubscriptionAction(), createSubscriptionPlanAction(), deleteSubscriptionPlanAction(), grantUserSubscriptionAction(), guardRequest(), parseId(), revalidateSubscriptionViews(), SubscriptionPlanActionResult (+50 more)

### Community 1 - "ProfileManager.tsx"
Cohesion: 0.07
Nodes (47): guardRequest(), ProfileActionResult, revalidateProfilePages(), updateProfileAction(), dynamic, faTime, metadata, PanelProfilePage() (+39 more)

### Community 2 - "VerificationManager.tsx"
Cohesion: 0.12
Nodes (25): ModalProps, SIZE_CLASSES, AdminVerificationFormProps, DocDraft, IdentityDraft, PERSON_TYPE_ICONS, UserVerificationSectionProps, VerificationStatusBadgeProps (+17 more)

### Community 3 - "UserProfile.tsx"
Cohesion: 0.15
Nodes (25): ColorSwatch(), ColorSwatchProps, CountPill(), ProfileSection(), ProfileSectionProps, SectionEmpty(), headlinePrice(), UserPriceTablePreview() (+17 more)

### Community 4 - "admin-buy-ads.ts"
Cohesion: 0.13
Nodes (20): AdminBuyAdDetailPage(), dynamic, metadata, PageProps, ADMIN_BUY_AD_PAGE_SIZE, adminBuyAdDetailInclude, adminBuyAdInclude, AdminBuyAdRow (+12 more)

### Community 5 - "SearchableSelect"
Cohesion: 0.13
Nodes (20): AdsFilters(), PARAM_KEYS, normalize(), SearchableSelect(), commit(), onSearchKeyDown(), SearchableSelectOption, SearchableSelectProps (+12 more)

### Community 6 - "lib/options.ts"
Cohesion: 0.26
Nodes (9): ItemDraft, OptionFormModalProps, OptionsManagerProps, OptionsTable(), OptionsTableProps, typeLabel(), OptionItemRecord, OptionRecord (+1 more)

### Community 7 - "CarOffersView.tsx"
Cohesion: 0.12
Nodes (26): CurrencyToggleProps, CarOffersViewProps, compareDigits(), PriceOrder, sortOffers(), sortValue(), UpdatedAt(), initials() (+18 more)

### Community 8 - "BuyAdDetailManager.tsx"
Cohesion: 0.19
Nodes (22): AdminBuyAdActionResult, deleteAdminBuyAdAction(), deleteAdminBuyAdOfferAction(), guardRequest(), parseBigInt(), revalidateBuyAdPages(), setAdminBuyAdActiveAction(), updateAd() (+14 more)

### Community 9 - "Admin authentication flow"
Cohesion: 0.05
Nodes (30): Persian RTL admin panel, AdminShell component, admins table, admin/auth-actions.ts login/logout Server Actions, AUTH_SECRET env, AUTH_SESSION_TTL_SECONDS env (default 28800), bcryptjs password hashing, /admin/dashboard (empty content area) (+22 more)

### Community 10 - "PriceTableManager.tsx"
Cohesion: 0.10
Nodes (30): CarTypeFormModalProps, CarTypesManagerProps, CarTypesTableProps, CarFormModalProps, CarsManager(), handleConfirmDelete(), handleCreateSuccess(), handleError() (+22 more)

### Community 11 - "ThemeSwitch.tsx"
Cohesion: 0.22
Nodes (13): PanelAppLayout(), PanelSectionLayout(), viewport, PanelShellProps, applyTheme(), ThemeSwitch(), ThemeSwitchProps, isPanelTheme() (+5 more)

### Community 12 - "colors/actions.ts"
Cohesion: 0.14
Nodes (24): ColorActionResult, ColorSimpleActionResult, createColorAction(), deleteColorAction(), DUPLICATE_NAME_RESULT, guardRequest(), isPrismaCode(), revalidateColorPages() (+16 more)

### Community 13 - "AdsManager.tsx"
Cohesion: 0.15
Nodes (24): AdsFiltersProps, AdsFilterValues, AdsUserOption, AdsManagerProps, AdsTableProps, ColorsManagerProps, ColorsTable(), ColorsTableProps (+16 more)

### Community 14 - "panel-search.ts"
Cohesion: 0.11
Nodes (34): DEFAULTS, SearchFiltersProps, SORTS, adDetailInclude, AdViewer, buildOrderBy(), buildWhere(), faDate (+26 more)

### Community 15 - "car-form/actions.ts"
Cohesion: 0.13
Nodes (24): createOptionAction(), deleteOptionAction(), guardRequest(), isPrismaCode(), OptionActionResult, OptionSimpleActionResult, revalidateOptionPages(), toggleOptionActiveAction() (+16 more)

### Community 16 - "AdDetailView.tsx"
Cohesion: 0.14
Nodes (19): AdDetailPage(), dynamic, metadata, AdDetailView(), AdDetailViewProps, PriceEquivalent(), SectionTitle(), Spec() (+11 more)

### Community 17 - "panel/auth-actions.ts"
Cohesion: 0.10
Nodes (29): getClientIp(), logoutUserAction(), minutes(), requestOtpAction(), RequestOtpActionResult, verifyOtpAction(), VerifyOtpActionResult, deliverOtpSms() (+21 more)

### Community 18 - "PurchaseRequestDetailManager.tsx"
Cohesion: 0.16
Nodes (19): AdminPurchaseRequestPage(), dynamic, metadata, PageProps, CardTitle(), CodeChip(), groupCode(), PersonFlags() (+11 more)

### Community 19 - "lib/price-table.ts"
Cohesion: 0.11
Nodes (27): parseBigInt(), saveUserPriceTableAction(), guardRequest(), parseBigInt(), saveMyPriceTableAction(), UserPriceTablePreviewProps, UserProfileProps, MyPriceTableManagerProps (+19 more)

### Community 20 - "lib/system-settings.ts"
Cohesion: 0.15
Nodes (23): parseActiveProvinceIds(), parseEnabledPriceFields(), DEFAULT_SYSTEM_SETTINGS, DEFAULT_USER_CODE_ROTATION_MINUTES, formatGeoPoint(), MAX_ABOUT_TEXT_LENGTH, MAX_AD_PAGE_NOTICE_LENGTH, MAX_CONTACT_ADDRESS_LENGTH (+15 more)

### Community 21 - "MyPriceTableManager.tsx"
Cohesion: 0.12
Nodes (30): borderFor(), Drafts, duplicateTierKeys(), emptyDraft(), emptyTier(), ErrorText(), FILTERS, inputBase (+22 more)

### Community 22 - "normalizeDigits"
Cohesion: 0.11
Nodes (24): BUY_AD_DESCRIPTION_MAX, BUY_AD_OFFER_MAX_DIGITS, MILEAGE_MAX, PRICE_CURRENCIES, isValidTierYear(), normalizeYear(), normalizeDigits(), ALLOWED_IMAGE_MIME_TYPES (+16 more)

### Community 23 - "TeamManager.tsx"
Cohesion: 0.17
Nodes (18): AdminTeamPage(), dynamic, metadata, byDisplayOrder(), ModalState, TeamManager(), handleConfirmDelete(), handleMove() (+10 more)

### Community 24 - "buy/actions.ts"
Cohesion: 0.16
Nodes (25): dynamic, GET(), BuyAdActionResult, BuyAdSimpleResult, createBuyAdAction(), deleteBuyAdAction(), findBiddableAd(), guardRequest() (+17 more)

### Community 25 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): jetbrainsMono, metadata, vazirmatn

### Community 26 - "BuyAdOffersPanel.tsx"
Cohesion: 0.15
Nodes (22): BuyAdOffersResult, BuyAdOffersPanel(), handleResult(), submitOffer(), toggleBidding(), withdraw(), BuyAdOffersPanelProps, cleanDigits() (+14 more)

### Community 27 - "search/page.tsx"
Cohesion: 0.10
Nodes (28): BuyAdsSearchPage(), dynamic, metadata, SearchParams, dynamic, filtersToQuery(), metadata, PanelSearchPage() (+20 more)

### Community 28 - "SaleAdFormModal.tsx"
Cohesion: 0.09
Nodes (30): FieldError(), inputClassName(), nextKey(), SaleAdFormModal(), addRow(), TermRow, AdExtraFieldsProps, AdFieldTheme (+22 more)

### Community 29 - "price-table-shared.ts"
Cohesion: 0.13
Nodes (21): DEFAULT_PRICE_TABLE_CURRENCY, comparePriceColumns(), digitsOnly(), normalizeUsdPrice(), PRICE_TABLE_ALL_PRICE_KEYS, PRICE_TABLE_MAX_TIERS, PRICE_TABLE_PARTNER_KEYS, PRICE_TABLE_PRICE_MAX_DIGITS (+13 more)

### Community 30 - "cars/actions.ts"
Cohesion: 0.28
Nodes (14): CarActionResult, CarSimpleActionResult, createCarAction(), deleteCarAction(), getCarDescriptionAction(), guardRequest(), isPrismaCode(), STALE_RELATION_RESULT (+6 more)

### Community 31 - "sale-ads/actions.ts"
Cohesion: 0.08
Nodes (61): createUserCarAction(), deleteUserCarAction(), guardRequest(), isPrismaCode(), parseBigInt(), PRICE_CHANGE_SOURCE, revalidateUserPages(), toggleUserCarActiveAction() (+53 more)

### Community 32 - "catalog.ts"
Cohesion: 0.12
Nodes (36): AdminBrandsPage(), dynamic, metadata, AdminCarsPage(), dynamic, metadata, guardRequest(), parseBigInt() (+28 more)

### Community 33 - "price-list.ts"
Cohesion: 0.13
Nodes (33): generateMetadata(), CarInfoRow, carInfoSelect, compareDigitPrices(), compareOffers(), countPriceListSellers(), getPriceListCarDetail(), getPriceListMarketStats() (+25 more)

### Community 34 - "removeUpload"
Cohesion: 0.28
Nodes (11): createSaleTermAction(), deleteSaleTermAction(), guardRequest(), parseId(), SaleTermActionResult, SaleTermSimpleActionResult, toggleSaleTermActiveAction(), updateSaleTermAction() (+3 more)

### Community 35 - "PanelShell.tsx"
Cohesion: 0.16
Nodes (15): DollarTicker(), activeDockKey(), PAGE_TITLES, PANEL_NAV_ITEMS, PanelNavItem, panelPageTitle(), startsWith(), PanelNotice() (+7 more)

### Community 36 - "prisma.ts"
Cohesion: 0.06
Nodes (50): @prisma/client, AdminAllAdsPage(), dynamic, metadata, PageProps, SearchParams, single(), toBigIntOrNull() (+42 more)

### Community 37 - "ContactView.tsx"
Cohesion: 0.10
Nodes (28): BranchMapPoint, ConsultationFab(), ConsultationFabProps, BranchCard(), BranchesMap, BranchesSection(), pad2(), useIsRailLayout() (+20 more)

### Community 38 - "admin/auth-actions.ts"
Cohesion: 0.15
Nodes (22): server-only, authenticateAdmin(), ADMIN_SESSION_COOKIE, DEFAULT_SESSION_TTL_SECONDS, getSessionTtlSeconds(), PASSWORD_HASH_ROUNDS, USER_SESSION_COOKIE, AdminSessionPayload (+14 more)

### Community 39 - "BuyAdsManager.tsx"
Cohesion: 0.20
Nodes (17): BuyAdsFilters(), BuyAdsFiltersProps, Segmented(), BuyAdsManagerProps, BuyAdsTableProps, AdminBuyAdListResult, ADMIN_BUY_AD_FILTER_DEFAULTS, ADMIN_BUY_AD_PARAM_KEYS (+9 more)

### Community 40 - "price-list/[carId]/page.tsx"
Cohesion: 0.09
Nodes (44): AdminUserPriceTablePage(), dynamic, metadata, PageProps, dynamic, PageProps, PriceListCarPage(), PanelPriceListPage() (+36 more)

### Community 41 - "sponsors/actions.ts"
Cohesion: 0.11
Nodes (39): createSponsorAction(), deleteSponsorAction(), guardRequest(), nextSortOrder(), parseId(), reorderSponsorsAction(), revalidateSponsorPages(), SponsorActionResult (+31 more)

### Community 42 - "brands/actions.ts"
Cohesion: 0.13
Nodes (26): BrandActionResult, BrandSimpleActionResult, createBrandAction(), deleteBrandAction(), guardRequest(), isPrismaCode(), toggleBrandActiveAction(), updateBrandAction() (+18 more)

### Community 43 - "user-codes.ts"
Cohesion: 0.16
Nodes (16): metadata, PageProps, PanelContactPage(), InfoTabs(), onKeyDown(), select(), listActiveBranches(), getSystemSettings (+8 more)

### Community 44 - "VerificationManager"
Cohesion: 0.25
Nodes (10): submitVerificationAction(), FieldError(), identityDraftFrom(), inputClassName(), newDoc(), VerificationManager(), chooseFile(), handleSubmit() (+2 more)

### Community 45 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 47 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, autoprefixer@^10.4.20, postcss@^8.4.49, @types/leaflet@^1.9.12, @types/node@^20.17.10, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/sanitize-html@^2.16.2 (+14 more)

### Community 48 - "team/actions.ts"
Cohesion: 0.18
Nodes (21): createTeamMemberAction(), deleteTeamMemberAction(), guardRequest(), nextSortOrder(), parseId(), PHOTO_REQUIRED, reorderTeamMembersAction(), revalidateTeamPages() (+13 more)

### Community 49 - "BranchFormModal.tsx"
Cohesion: 0.08
Nodes (55): BranchActionResult, BranchReorderResult, BranchSimpleActionResult, createBranchAction(), deleteBranchAction(), guardRequest(), parseId(), placeError() (+47 more)

### Community 50 - "(app)/page.tsx"
Cohesion: 0.11
Nodes (23): metadata, PageProps, PanelLoginPage(), PanelLogo(), PanelLogoProps, SIZES, fieldClass(), FieldIcon() (+15 more)

### Community 51 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, clsx@^2.1.1, jose@^6.2.12, lucide-react@^0.469.0, next@^16.4.6, prisma@^7.10.1, @prisma/client@^6.19.3, react@^19.3.1 (+15 more)

### Community 52 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, db:deploy, db:generate, db:hash-user-passwords, db:migrate, db:seed, db:seed:locations (+5 more)

### Community 53 - "SearchFilters.tsx"
Cohesion: 0.26
Nodes (11): buildQuery(), UrlFilterBar(), applyAdvanced(), clearAll(), handleQueryChange(), handleSubmit(), navigate(), removeFilter() (+3 more)

### Community 54 - "cn"
Cohesion: 0.14
Nodes (27): AdsTable(), AdStatusBadge(), AdStatusBadgeProps, STYLES, BuyAdsTable(), PriceTableCarsTable(), PriceTableCarsTableProps, Badge() (+19 more)

### Community 55 - "(app)/price-list/page.tsx"
Cohesion: 0.13
Nodes (20): dynamic, metadata, PageProps, StatTile(), PlateGlyph(), PriceMarketIcon(), content(), PriceMarketTabsProps (+12 more)

### Community 56 - "rich-text.ts"
Cohesion: 0.31
Nodes (8): COLOR, CSS_SIZE, isRichTextEmpty(), normalizeRichText(), renderRichText(), RICH_TEXT_MAX_LENGTH, sanitizeRichText(), TEXT_ALIGN

### Community 57 - "SystemSettingsForm.tsx"
Cohesion: 0.14
Nodes (21): saveSystemSettingsAction(), SystemSettingsActionResult, ContactField, ContactInput(), ContactValues, inputClassName(), pickContact(), SettingCard() (+13 more)

### Community 58 - "proxy.ts"
Cohesion: 0.32
Nodes (7): AREAS, config, isPassthrough(), PASSTHROUGH_PREFIXES, ProtectedArea, proxy(), redirectTo()

### Community 59 - "AboutHeroScene.tsx"
Cohesion: 0.18
Nodes (14): AboutHeroScene(), Building, buildSkyline(), Car(), SKYLINE, Skyline(), SPOKES, STREAKS (+6 more)

### Community 60 - "RichTextEditor.tsx"
Cohesion: 0.12
Nodes (18): @tiptap/extension-text-style@^3.34.0, @tiptap/extensions@^3.34.0, @tiptap/react@^3.34.0, @tiptap/starter-kit@^3.34.0, @tiptap/extension-text-style, @tiptap/extensions, @tiptap/react, @tiptap/starter-kit (+10 more)

### Community 61 - "tailwindcss"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 62 - "CurrencyRates.tsx"
Cohesion: 0.12
Nodes (21): dynamic, metadata, PanelDashboardPage(), ChangePill(), CountdownRing(), CURRENCIES, CurrencyRates(), CurrencyRatesProps (+13 more)

### Community 63 - "uploads.ts"
Cohesion: 0.06
Nodes (48): assertDevelopmentEnvironment(), DEV_ADMIN, DATA_DIR, readRows(), seedLocations(), unquote(), main(), CarImagesPage() (+40 more)

### Community 64 - "user-codes.ts"
Cohesion: 0.15
Nodes (15): dynamic, metadata, PanelSellersPage(), hueOf(), sellerInitials(), SellerMonogram(), DirectorySeller, SellersDirectory() (+7 more)

### Community 65 - "PriceListBrowser.tsx"
Cohesion: 0.21
Nodes (10): Edges, HorizontalScroller(), HorizontalScrollerProps, ColumnHeading(), carHref(), hasAnyPrice(), PriceListBrowser(), openRow() (+2 more)

### Community 66 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.33
Nodes (4): graphify skill (project-local), GRAPH_REPORT.md, graphify knowledge graph (graphify-out/), graphify-out/wiki/index.md

### Community 69 - "bcryptjs"
Cohesion: 0.40
Nodes (3): bcryptjs@^3.0.3, prisma, bcryptjs

### Community 72 - "BranchesMap.tsx"
Cohesion: 0.18
Nodes (23): BranchesMap(), BranchesMapProps, escapeHtml(), createMap(), hasNeshanKey, injectOnce(), IRAN_CENTER, IRAN_ZOOM (+15 more)

### Community 73 - "DivarImportManager.tsx"
Cohesion: 0.21
Nodes (14): DivarScanBrand, buildBatches(), CarTypeOption, DivarImportManager(), handleImport(), handleScan(), run(), EMPTY_TOTALS (+6 more)

### Community 74 - "formatPersianNumber"
Cohesion: 0.08
Nodes (47): AdminDashboardPage(), dynamic, greetingFor(), metadata, AdsTrendChart(), AdsTrendChartProps, MARGIN, niceStep() (+39 more)

### Community 76 - "divar-import.ts"
Cohesion: 0.19
Nodes (19): DivarImportBatchResult, DivarScanResult, guardRequest(), importDivarBatchAction(), scanDivarDataAction(), CarTypeRef, childrenOf(), cleanKey() (+11 more)

### Community 77 - "purchase-requests-shared.ts"
Cohesion: 0.18
Nodes (22): jalaliDay, PERIODS, PurchaseRequestsFiltersProps, PurchaseRequestsManagerProps, ADMIN_PURCHASE_REQUEST_FILTER_DEFAULTS, ADMIN_PURCHASE_REQUEST_PARAM_KEYS, ADMIN_PURCHASE_REQUEST_SORT_LABELS, ADMIN_PURCHASE_REQUEST_SORTS (+14 more)

### Community 78 - "AdminVerificationForm"
Cohesion: 0.27
Nodes (9): adminSubmitVerificationAction(), AdminVerificationForm(), chooseFile(), handleSubmit(), removeDoc(), updateDoc(), FieldError(), inputClassName() (+1 more)

### Community 79 - "validation/purchase-requests.ts"
Cohesion: 0.12
Nodes (22): clientIp(), loadPurchaseRequestLocationsAction(), submitPurchaseRequestAction(), SubmitPurchaseRequestResult, tooMany(), handleSubmit(), isTrustedOrigin(), createPurchaseRequest() (+14 more)

### Community 80 - "react"
Cohesion: 0.11
Nodes (22): lucide-react, react, faDate, ModalState, STATUS_FILTERS, ModalState, CarTypesTable(), ModalState (+14 more)

### Community 81 - "admin.ts"
Cohesion: 0.09
Nodes (25): zod, PASSWORD_MIN_LENGTH, AdminLoginInput, adminLoginSchema, FieldErrors, normalizePhone(), AdminFormInput, emailSchema (+17 more)

### Community 82 - "verification-submission.ts"
Cohesion: 0.13
Nodes (22): AdminSubmitVerificationResult, revalidateVerificationPages(), reviewVerificationAction(), ReviewVerificationResult, isValidCompanyNationalId(), isValidNationalCode(), profileUpdateSchema, isVerificationPersonType() (+14 more)

### Community 83 - "buy-ads/page.tsx"
Cohesion: 0.18
Nodes (10): AdminBuyAdsPage(), dynamic, metadata, PageProps, getAdminBuyAdCounts(), getAdminBuyAdFilterOptions(), parseAdminBuyAdFilters(), year() (+2 more)

### Community 84 - "next"
Cohesion: 0.09
Nodes (40): next, dynamic, EditBuyAdPage(), metadata, dynamic, metadata, NewBuyAdDetailsPage(), dynamic (+32 more)

### Community 85 - "SponsorsMarquee.tsx"
Cohesion: 0.50
Nodes (4): SponsorCard(), SponsorsMarquee(), SponsorsMarqueeItem, SponsorsMarqueeProps

### Community 86 - "car-types/actions.ts"
Cohesion: 0.32
Nodes (11): CarTypeActionResult, CarTypeSimpleActionResult, createCarTypeAction(), guardRequest(), updateCarTypeAction(), CarTypeFormModal(), handleSubmit(), inputClassName() (+3 more)

### Community 87 - "adminActionDenied"
Cohesion: 0.13
Nodes (31): createUserAction(), deleteUserAction(), findUsersByCodeAction(), guardRequest(), revalidateCollaboratorContent(), toggleUserActiveAction(), toggleUserCollaborateAction(), updateUserAction() (+23 more)

### Community 88 - "AdKindTabs.tsx"
Cohesion: 0.18
Nodes (13): framer-motion@^11.15.0, framer-motion, dynamic, MyAdsTabsLayout(), dynamic, SearchTabsLayout(), AdKind, AdKindTabs() (+5 more)

### Community 89 - "MyBuyAdsManager.tsx"
Cohesion: 0.20
Nodes (12): dynamic, metadata, MyBuyAdsPage(), BuyAdCardProps, MyBuyAdCardProps, FILTERS, MyBuyAdsManager(), MyBuyAdsManagerProps (+4 more)

### Community 90 - "PurchaseRequestsManager"
Cohesion: 0.22
Nodes (10): Chip(), PurchaseRequestsFilters(), apply(), applyPeriod(), Segmented(), buildPageList(), PageLink(), PurchaseRequestsManager() (+2 more)

### Community 91 - "lib/purchase-requests.ts"
Cohesion: 0.08
Nodes (38): AdminPurchaseRequestsPage(), dynamic, generateMetadata(), PageProps, toAudience(), div(), jalaliToGregorian(), parseJalaliDate() (+30 more)

### Community 92 - "CarTypesManager"
Cohesion: 0.26
Nodes (11): deleteCarTypeAction(), isPrismaCode(), AdminCarTypesPage(), dynamic, metadata, CarTypesManager(), handleConfirmDelete(), handleCreateSuccess() (+3 more)

### Community 93 - "market-rates.ts"
Cohesion: 0.23
Nodes (11): dynamic, GET(), fetchFromSource(), getMarketRates(), Item, itemSchema, nullableNumber, payloadSchema (+3 more)

### Community 94 - "validation/car-types.ts"
Cohesion: 0.19
Nodes (12): carTypeCoreSchema, CarTypeFormValues, fallbackSlug(), ParsedCarTypeForm, ParsedCarTypeFormFailure, ParsedCarTypeFormSuccess, resolveSlug(), slugify() (+4 more)

### Community 95 - "AdminShell.tsx"
Cohesion: 0.09
Nodes (29): AdminLoginPage(), LOGIN_HIGHLIGHTS, metadata, AdminForbiddenPage(), dynamic, metadata, AdminPanelLayout(), ActiveNavInfo (+21 more)

### Community 96 - "cars/route.ts"
Cohesion: 0.60
Nodes (4): dynamic, GET(), idOrNull(), listBrandCarChoices()

### Community 97 - "admin/auth-actions.ts"
Cohesion: 0.29
Nodes (10): getClientIp(), LoginActionResult, loginAdminAction(), logoutAdminAction(), LoginForm(), handleSubmit(), resetAttempts(), clearSessionCookie() (+2 more)

### Community 98 - "BuyAdDetailView.tsx"
Cohesion: 0.14
Nodes (30): AdGallery(), NoImage(), BuyAdNoImage(), BuyRequestBadge(), BuySpecTiles(), BuySpecTilesProps, BuyAdCard(), BuyAdDetailView() (+22 more)

### Community 99 - "AdPriceHistory.tsx"
Cohesion: 0.29
Nodes (8): AdPriceHistory(), percent(), PriceHistoryPanel(), formatCompact(), PAD, PriceHistoryChart(), PriceHistoryChartProps, SearchPricePoint

### Community 100 - "buy-ads-shared.ts"
Cohesion: 0.26
Nodes (11): BuyAdFiltersProps, MILEAGE_OPTIONS, SORTS, BUY_AD_FILTER_DEFAULTS, BUY_AD_MILEAGE_STEPS, BUY_AD_OFFER_POLL_MS, BUY_AD_SORT_LABELS, BUY_AD_SORTS (+3 more)

### Community 101 - "requests/page.tsx"
Cohesion: 0.28
Nodes (8): dynamic, metadata, MyPurchaseRequestsPage(), groupCode(), RequestRow(), listMyPurchaseRequests(), PURCHASE_REQUEST_STATUS_TONES, purchaseRequestSourceLabel()

### Community 102 - "TeamMemberFormModal.tsx"
Cohesion: 0.24
Nodes (8): TeamMemberFormModalProps, ParsedTeamMemberForm, TEAM_BIO_MAX_LENGTH, TEAM_NAME_MAX_LENGTH, TEAM_POSITION_MAX_LENGTH, TEAM_SORT_ORDER_MAX, TeamMemberFormValues, teamMemberSchema

### Community 103 - "lib/user-cars.ts"
Cohesion: 0.07
Nodes (37): AdminUserProfilePage(), dynamic, metadata, PageProps, AdminUsersPage(), dynamic, metadata, dynamic (+29 more)

### Community 104 - "admins/actions.ts"
Cohesion: 0.06
Nodes (68): ActionError, AdminActionResult, AdminSimpleActionResult, createAdminAction(), deleteAdminAction(), DUPLICATE_PHONE, guardRequest(), isLastActiveRoot() (+60 more)

### Community 105 - "lib/buy-ads.ts"
Cohesion: 0.13
Nodes (21): BuyAdDetailPage(), dynamic, metadata, buildOrderBy(), buildWhere(), BUY_AD_PAGE_SIZE, buyAdDetailInclude, buyAdInclude (+13 more)

### Community 106 - "adminActionDenied"
Cohesion: 0.15
Nodes (25): addCarImageAction(), CarImageActionResult, CarImageSimpleActionResult, deleteCarImageAction(), deleteCarVideoAction(), guardRequest(), CarImagesManager(), handleConfirmDelete() (+17 more)

### Community 107 - "isTrustedOrigin"
Cohesion: 0.38
Nodes (9): PurchaseRequestActionResult, revalidateRequests(), savePurchaseRequestNoteAction(), setPurchaseRequestStatusAction(), authorizeAdminAction(), savePurchaseRequestNote(), setPurchaseRequestStatus(), isPurchaseRequestStatus() (+1 more)

### Community 108 - "CarMediaSlider.tsx"
Cohesion: 0.27
Nodes (7): react-dom@^19.3.1, react-dom, CarMediaSlider(), CarMediaSliderProps, MediaViewer(), slideOffset(), CarMediaItem

### Community 109 - "BuyAdsManager"
Cohesion: 0.33
Nodes (9): setAdminBuyAdBiddingAction(), buildPageList(), BuyAdsManager(), handleConfirmDelete(), handleToggleActive(), handleToggleBidding(), patchAd(), showToast() (+1 more)

### Community 110 - "BuyAdForm.tsx"
Cohesion: 0.36
Nodes (9): BuyAdForm(), BuyAdFormColor, digitsToAscii(), FieldError(), inputClass(), MILEAGE_PRESETS, mileageNumber(), presetLabel() (+1 more)

### Community 112 - "validation/brands.ts"
Cohesion: 0.21
Nodes (10): brandCoreSchema, BrandFormValues, fallbackSlug(), MAX_IMAGE_SIZE_BYTES, parseBrandForm(), ParsedBrandForm, ParsedBrandFormFailure, ParsedBrandFormSuccess (+2 more)

## Ambiguous Edges - Review These
- `OptionType enum (options.type)` → `options.type enum (text, number, select, checkbox)`  [AMBIGUOUS]
  SCHEMA_REVIEW.md · relation: conceptually_related_to

## Knowledge Gaps
- **20 isolated node(s):** `Luxury Performance Car Branding`, `Hero Car Image`, `graphify skill (project-local)`, `GRAPH_REPORT.md`, `graphify-out/wiki/index.md` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 729 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `toPersianDigits()` connect `BuyAdDetailView.tsx` to `subscriptions/actions.ts`, `ProfileManager.tsx`, `VerificationManager.tsx`, `UserProfile.tsx`, `SearchableSelect`, `lib/options.ts`, `CarOffersView.tsx`, `BuyAdDetailManager.tsx`, `PriceTableManager.tsx`, `colors/actions.ts`, `AdsManager.tsx`, `panel-search.ts`, `car-form/actions.ts`, `AdDetailView.tsx`, `panel/auth-actions.ts`, `PurchaseRequestDetailManager.tsx`, `lib/price-table.ts`, `MyPriceTableManager.tsx`, `normalizeDigits`, `TeamManager.tsx`, `buy/actions.ts`, `BuyAdOffersPanel.tsx`, `search/page.tsx`, `SaleAdFormModal.tsx`, `price-table-shared.ts`, `sale-ads/actions.ts`, `PanelShell.tsx`, `prisma.ts`, `ContactView.tsx`, `BuyAdsManager.tsx`, `price-list/[carId]/page.tsx`, `sponsors/actions.ts`, `brands/actions.ts`, `VerificationManager`, `team/actions.ts`, `BranchFormModal.tsx`, `(app)/page.tsx`, `SearchFilters.tsx`, `cn`, `(app)/price-list/page.tsx`, `SystemSettingsForm.tsx`, `AboutHeroScene.tsx`, `CurrencyRates.tsx`, `user-codes.ts`, `PriceListBrowser.tsx`, `DivarImportManager.tsx`, `formatPersianNumber`, `purchase-requests-shared.ts`, `AdminVerificationForm`, `validation/purchase-requests.ts`, `react`, `verification-submission.ts`, `next`, `adminActionDenied`, `AdKindTabs.tsx`, `MyBuyAdsManager.tsx`, `PurchaseRequestsManager`, `CarTypesManager`, `AdminShell.tsx`, `AdPriceHistory.tsx`, `buy-ads-shared.ts`, `requests/page.tsx`, `TeamMemberFormModal.tsx`, `admins/actions.ts`, `adminActionDenied`, `CarMediaSlider.tsx`, `BuyAdsManager`, `BuyAdForm.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **What connects `Luxury Performance Car Branding`, `Hero Car Image`, `graphify skill (project-local)` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `subscriptions/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07726075504828797 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `subscriptions/actions.ts`, `ProfileManager.tsx`, `VerificationManager.tsx`, `UserProfile.tsx`, `admin-buy-ads.ts`, `SearchableSelect`, `BuyAdDetailManager.tsx`, `PriceTableManager.tsx`, `ThemeSwitch.tsx`, `colors/actions.ts`, `AdsManager.tsx`, `car-form/actions.ts`, `AdDetailView.tsx`, `panel/auth-actions.ts`, `PurchaseRequestDetailManager.tsx`, `lib/price-table.ts`, `TeamManager.tsx`, `buy/actions.ts`, `app/layout.tsx`, `BuyAdOffersPanel.tsx`, `search/page.tsx`, `SaleAdFormModal.tsx`, `cars/actions.ts`, `sale-ads/actions.ts`, `catalog.ts`, `removeUpload`, `PanelShell.tsx`, `prisma.ts`, `ContactView.tsx`, `admin/auth-actions.ts`, `BuyAdsManager.tsx`, `price-list/[carId]/page.tsx`, `sponsors/actions.ts`, `brands/actions.ts`, `user-codes.ts`, `package.json`, `team/actions.ts`, `BranchFormModal.tsx`, `(app)/page.tsx`, `dependencies`, `SearchFilters.tsx`, `cn`, `(app)/price-list/page.tsx`, `SystemSettingsForm.tsx`, `proxy.ts`, `AboutHeroScene.tsx`, `CurrencyRates.tsx`, `uploads.ts`, `user-codes.ts`, `PriceListBrowser.tsx`, `formatPersianNumber`, `divar-import.ts`, `purchase-requests-shared.ts`, `validation/purchase-requests.ts`, `react`, `verification-submission.ts`, `buy-ads/page.tsx`, `car-types/actions.ts`, `adminActionDenied`, `AdKindTabs.tsx`, `MyBuyAdsManager.tsx`, `lib/purchase-requests.ts`, `CarTypesManager`, `market-rates.ts`, `AdminShell.tsx`, `cars/route.ts`, `admin/auth-actions.ts`, `BuyAdDetailView.tsx`, `requests/page.tsx`, `lib/user-cars.ts`, `admins/actions.ts`, `lib/buy-ads.ts`, `adminActionDenied`, `isTrustedOrigin`, `BuyAdForm.tsx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `ProfileManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06779661016949153 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `subscriptions/actions.ts`, `ProfileManager.tsx`, `VerificationManager.tsx`, `UserProfile.tsx`, `SearchableSelect`, `lib/options.ts`, `CarOffersView.tsx`, `BuyAdDetailManager.tsx`, `PriceTableManager.tsx`, `ThemeSwitch.tsx`, `colors/actions.ts`, `AdsManager.tsx`, `car-form/actions.ts`, `AdDetailView.tsx`, `PurchaseRequestDetailManager.tsx`, `MyPriceTableManager.tsx`, `TeamManager.tsx`, `BuyAdOffersPanel.tsx`, `search/page.tsx`, `SaleAdFormModal.tsx`, `cars/actions.ts`, `sale-ads/actions.ts`, `removeUpload`, `PanelShell.tsx`, `ContactView.tsx`, `BuyAdsManager.tsx`, `price-list/[carId]/page.tsx`, `sponsors/actions.ts`, `brands/actions.ts`, `user-codes.ts`, `VerificationManager`, `team/actions.ts`, `BranchFormModal.tsx`, `(app)/page.tsx`, `SearchFilters.tsx`, `(app)/price-list/page.tsx`, `SystemSettingsForm.tsx`, `AboutHeroScene.tsx`, `RichTextEditor.tsx`, `CurrencyRates.tsx`, `user-codes.ts`, `PriceListBrowser.tsx`, `BranchesMap.tsx`, `DivarImportManager.tsx`, `formatPersianNumber`, `purchase-requests-shared.ts`, `AdminVerificationForm`, `react`, `next`, `SponsorsMarquee.tsx`, `car-types/actions.ts`, `adminActionDenied`, `AdKindTabs.tsx`, `MyBuyAdsManager.tsx`, `PurchaseRequestsManager`, `AdminShell.tsx`, `admin/auth-actions.ts`, `BuyAdDetailView.tsx`, `AdPriceHistory.tsx`, `requests/page.tsx`, `TeamMemberFormModal.tsx`, `lib/user-cars.ts`, `admins/actions.ts`, `adminActionDenied`, `CarMediaSlider.tsx`, `BuyAdsManager`, `BuyAdForm.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `OptionType enum (options.type)` and `options.type enum (text, number, select, checkbox)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._