import { supabase } from "./supabaseClient";
import type { Car } from "@/data/cars";
import { cache } from "react";

function mapRow(row: any): Car {
  return {
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    year: row.year,
    priceLabel: row.price_label,
    priceNum: row.price_num,
    fuel: row.fuel,
    transmission: row.transmission,
    color: row.color,
    km: row.km_text,
    kmNum: row.km_num,
    location: row.location,
    body: row.body_type,
    seats: row.seats,
    owner: row.owner_type,
    note: row.note,
    badges: row.badges || [],
    features: row.features || [],
    isFeatured: row.is_featured,
    status: row.status,
    image: row.image,
  };
}

export const getAllCars = cache(async (): Promise<Car[]> => {
  const { data, error } = await supabase
    .from("cars")
    .select("slug, name, brand, year, price_label, price_num, fuel, transmission, color, km_text, km_num, location, body_type, seats, owner_type, note, badges, features, is_featured, status, image")
    .eq("is_active", true)
    .order("created_at", { ascending: true })
    .limit(100);
  if (error) { console.log("Supabase error", error); return []; }
  return (data || []).map(mapRow);
});

export const getFeaturedCars = cache(async (): Promise<Car[]> => {
  const { data, error } = await supabase.from("cars").select("*").eq("is_active", true).eq("is_featured", true).order("created_at", { ascending: true }).limit(4);
  if (error) { console.log("Supabase error", error); return []; }
  return (data || []).map(mapRow);
});

export const getCarBySlug = cache(async (slug: string): Promise<Car | null> => {
  const { data, error } = await supabase.from("cars").select("*").eq("slug", slug).eq("is_active", true).single();
  if (error || !data) return null;
  return mapRow(data);
});