"use client";
import { useRef, useState } from "react";
import CarCard from "./CarCard";
import type { Car } from "@/data/cars";

export default function CarCarousel({ cars }: { cars: Car[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    if (!ref.current) return;
    const w = ref.current.scrollWidth / cars.length;
    setActive(Math.round(ref.current.scrollLeft / w));
  };
  const goTo = (i: number) => {
    if (!ref.current) return;
    const card = ref.current.children[i] as HTMLElement;
    if (card) ref.current.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
  };
  return (
    <div>
      <div ref={ref} onScroll={onScroll} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
        {cars.map((car) => <CarCard key={car.slug} car={car} />)}
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {cars.map((_, i) => (
          <button key={i} aria-label={`Go to car ${i + 1}`} onClick={() => goTo(i)} className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-red-600" : "w-2 bg-[#E5E7EB]"}`} />
        ))}
      </div>
    </div>
  );
}