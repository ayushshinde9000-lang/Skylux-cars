"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getAllCars } from "@/lib/getCars";
import type { Car } from "@/data/cars";
import CarCard from "@/components/CarCard";
import Link from "next/link";

function CarsList() {
  const params = useSearchParams();
  const initialMake = params.get("make") || "All";
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [make, setMake] = useState(initialMake);
  const [fuel, setFuel] = useState("All");
  const [budget, setBudget] = useState("All");
  const [year, setYear] = useState("All");

  useEffect(() => { getAllCars().then(setAllCars); }, []);

  const filtered = allCars.filter((c) => {
    if (make !== "All" && c.brand !== make) return false;
    if (fuel !== "All" && c.fuel !== fuel) return false;
    if (year !== "All" && String(c.year) !== year) return false;
    if (budget === "Under 10L" && (c.priceNum === null || c.priceNum >= 1000000)) return false;
    if (budget === "10-20L" && (c.priceNum === null || c.priceNum < 1000000 || c.priceNum > 2000000)) return false;
    if (budget === "20L+" && (c.priceNum === null || c.priceNum <= 2000000)) return false;
    return true;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      <h1 className="text-[28px] font-extrabold">All Cars</h1>
      <p className="text-[14px] text-[#5B6470]">Every car in the current inventory, presented the same way.</p>
      <div className="flex flex-wrap gap-3 mt-5 bg-white border border-[#E5E7EB] rounded-[12px] p-4">
        <select value={make} onChange={(e) => setMake(e.target.value)} className="border rounded-full px-3 py-2 text-[14px]"><option>All</option><option>Hyundai</option><option>Toyota</option><option>Mahindra</option><option>Honda</option><option>Maruti</option><option>Land Rover</option><option>Mercedes-Benz</option></select>
        <select value={fuel} onChange={(e) => setFuel(e.target.value)} className="border rounded-full px-3 py-2 text-[14px]"><option>All</option><option>Petrol</option><option>Diesel</option></select>
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className="border rounded-full px-3 py-2 text-[14px]"><option>All</option><option>Under 10L</option><option>10-20L</option><option>20L+</option></select>
        <select value={year} onChange={(e) => setYear(e.target.value)} className="border rounded-full px-3 py-2 text-[14px]"><option>All</option><option>2015</option><option>2017</option><option>2018</option><option>2019</option><option>2020</option><option>2022</option></select>
        <button onClick={() => { setMake("All"); setFuel("All"); setBudget("All"); setYear("All"); }} className="text-[14px] font-bold underline">Clear Filters</button>
      </div>
      {allCars.length === 0 ? <p className="mt-6 text-[14px]">Loading cars from database...</p> : filtered.length === 0 ? (
        <div className="bg-white border rounded-[12px] p-8 mt-6 text-center"><p className="font-bold">No cars match these filters.</p><p className="text-[14px] text-[#5B6470]">Try another year, make or budget.</p></div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filtered.map((car) => <div key={car.slug} className="[&>article]:w-full"><CarCard car={car} /></div>)}
        </div>
      )}
      <Link href="/test-drive" className="inline-block mt-8 bg-[#0A0A0A] text-white rounded-full px-5 py-3 text-[14px] font-bold">Book Test Drive</Link>
    </div>
  );
}

export default function CarsPage() {
  return <Suspense><CarsList /></Suspense>;
}