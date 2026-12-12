import Link from "next/link";
import type { Car } from "@/data/cars";

export default function CarCard({ car }: { car: Car }) {
  return (
    <article className="bg-white border border-[#E5E7EB] rounded-[12px] overflow-hidden shrink-0 snap-start w-[85vw] sm:w-[380px]">
      <div className="relative aspect-[16/10] bg-[#F4F5F7]">
        <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
        <span className="absolute left-3 top-3 bg-white rounded-full px-3 py-1 text-[11px] font-bold">Certified</span>
        <span className="absolute right-3 top-3 bg-white rounded-full px-3 py-1 text-[11px] font-bold">{car.body}</span>
      </div>
      <div className="p-5">
        <h3 className="text-[18px] font-extrabold leading-tight">{car.name}</h3>
        <p className="mt-2 text-[14px] text-[#5B6470] leading-relaxed min-h-[40px]">{car.note}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {car.badges.map((b) => (
            <span key={b} className="rounded-full border border-[#E5E7EB] bg-[#F4F5F7] px-2 py-1 text-[11px] font-semibold">{b}</span>
          ))}
        </div>
        <p className="mt-4 text-[20px] font-extrabold text-[#0B6FA4]">{car.priceLabel}</p>
        <p className="mt-2 border-t border-[#E5E7EB] pt-3 text-[14px] font-semibold text-[#5B6470]">{car.year} | {car.km} | {car.fuel}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/cars/${car.slug}`} className="text-center border border-[#0A0A0A] rounded-full py-2.5 text-[14px] font-bold">View Details</Link>
          <Link href={`/test-drive?car=${encodeURIComponent(car.name)}`} className="text-center bg-[#0A0A0A] text-white rounded-full py-2.5 text-[14px] font-bold">Book Test Drive</Link>
        </div>
      </div>
    </article>
  );
}