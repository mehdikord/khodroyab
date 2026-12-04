/**
 * Client-safe types of the province / city filter of the ad searches. Ads are
 * filtered by their owner's location (set in the profile or by the admin).
 */

export interface LocationFilterOption {
  id: string;
  name: string;
}

export interface LocationFilterOptions {
  /** Provinces that have at least one matching ad owner, alphabetically. */
  provinces: LocationFilterOption[];
  /** Cities with at least one matching ad owner, keyed by province id. */
  citiesByProvince: Record<string, LocationFilterOption[]>;
}
