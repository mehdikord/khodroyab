import "server-only";

import type { Prisma } from "@prisma/client";

import prisma from "@/lib/prisma";
import type { LocationFilterOption, LocationFilterOptions } from "@/lib/location-filter-shared";

/**
 * Optional province / city of a user (set in the customer profile or by the
 * admin). Customers filter sale and buy ads by the owner's location.
 */

export type UserLocationResult =
  | { ok: true; provinceId: number | null; cityId: number | null }
  | { ok: false; fieldErrors: Record<string, string> };

function toId(raw: FormDataEntryValue | null): number | null | "invalid" {
  if (typeof raw !== "string" || raw.trim() === "") return null;
  const value = raw.trim();
  if (!/^\d{1,10}$/.test(value)) return "invalid";
  const id = Number(value);
  return id > 0 ? id : "invalid";
}

/**
 * Validate the `provinceId` / `cityId` form fields. Both are optional; a city
 * must belong to the chosen province, and a city alone implies its province.
 */
export async function resolveUserLocation(formData: FormData): Promise<UserLocationResult> {
  const provinceRaw = toId(formData.get("provinceId"));
  const cityRaw = toId(formData.get("cityId"));
  if (provinceRaw === "invalid") return { ok: false, fieldErrors: { provinceId: "استان انتخاب‌شده معتبر نیست" } };
  if (cityRaw === "invalid") return { ok: false, fieldErrors: { cityId: "شهر انتخاب‌شده معتبر نیست" } };

  if (cityRaw !== null) {
    const city = await prisma.city.findUnique({ where: { id: cityRaw }, select: { provinceId: true } });
    if (!city) return { ok: false, fieldErrors: { cityId: "شهر انتخاب‌شده وجود ندارد" } };
    if (provinceRaw !== null && city.provinceId !== provinceRaw) {
      return { ok: false, fieldErrors: { cityId: "شهر انتخاب‌شده متعلق به این استان نیست" } };
    }
    return { ok: true, provinceId: city.provinceId, cityId: cityRaw };
  }

  if (provinceRaw !== null) {
    const province = await prisma.province.findUnique({ where: { id: provinceRaw }, select: { id: true } });
    if (!province) return { ok: false, fieldErrors: { provinceId: "استان انتخاب‌شده وجود ندارد" } };
  }
  return { ok: true, provinceId: provinceRaw, cityId: null };
}

/* ───────────────────────── search filter ───────────────────────── */

function toLocationId(value: string): number | null {
  return /^\d{1,10}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

/**
 * Condition on an ad's owner for the province / city filter (`null` when no
 * location filter is active). A city wins over its province.
 */
export function ownerLocationWhere(province: string, city: string): Prisma.UserWhereInput | null {
  const cityId = toLocationId(city);
  if (cityId !== null) return { cityId };
  const provinceId = toLocationId(province);
  if (provinceId !== null) return { provinceId };
  return null;
}

/** Provinces and cities of the users matching `owners` (e.g. sellers with a public ad). */
export async function getLocationFilterOptions(owners: Prisma.UserWhereInput): Promise<LocationFilterOptions> {
  const [provinces, cities] = await Promise.all([
    prisma.province.findMany({ where: { users: { some: owners } }, select: { id: true, name: true } }),
    prisma.city.findMany({ where: { users: { some: owners } }, select: { id: true, name: true, provinceId: true } }),
  ]);
  const collator = new Intl.Collator("fa");
  const byName = (a: { name: string }, b: { name: string }) => collator.compare(a.name, b.name);

  const citiesByProvince: Record<string, LocationFilterOption[]> = {};
  for (const city of [...cities].sort(byName)) {
    (citiesByProvince[String(city.provinceId)] ??= []).push({ id: String(city.id), name: city.name });
  }
  return {
    provinces: [...provinces].sort(byName).map((province) => ({ id: String(province.id), name: province.name })),
    citiesByProvince,
  };
}
