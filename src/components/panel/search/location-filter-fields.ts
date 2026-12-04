import type { LocationFilterOptions } from "@/lib/location-filter-shared";
import type { UrlFilterField, UrlFilterOption } from "@/components/panel/search/UrlFilterBar";

/** Province → city filter fields (by the ad owner's location) for `UrlFilterBar`. */
export function locationFilterFields(locations: LocationFilterOptions, ownerLabel: string): UrlFilterField[] {
  const toOptions = (items: { id: string; name: string }[]): UrlFilterOption[] => items.map((item) => ({ value: item.id, label: item.name }));
  const optionsByParent: Record<string, UrlFilterOption[]> = {};
  for (const [provinceId, cities] of Object.entries(locations.citiesByProvince)) optionsByParent[provinceId] = toOptions(cities);

  return [
    {
      key: "province",
      label: `استان ${ownerLabel}`,
      emptyLabel: "همه استان‌ها",
      options: toOptions(locations.provinces),
      chip: (label) => `استان: ${label}`,
    },
    {
      key: "city",
      label: `شهر ${ownerLabel}`,
      emptyLabel: "همه شهرها",
      options: [],
      dependsOn: { key: "province", optionsByParent, disabledLabel: "ابتدا استان را انتخاب کنید" },
      chip: (label) => `شهر: ${label}`,
    },
  ];
}
