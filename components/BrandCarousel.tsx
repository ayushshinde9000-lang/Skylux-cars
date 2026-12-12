import Link from "next/link";
import { brands } from "@/data/cars";

export default function BrandCarousel() {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar whitespace-nowrap">
      {brands.map((b) => (
        <Link key={b} href={`/cars?make=${encodeURIComponent(b)}`} className="shrink-0 bg-white border border-[#E5E7EB] rounded-full px-4 py-2 text-[14px] font-bold">
          {b}
        </Link>
      ))}
    </div>
  );
}