"use client";
import { useRef, useState } from "react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    if (!ref.current) return;
    const w = ref.current.scrollWidth / testimonials.length;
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
        {testimonials.map((t) => (
          <article key={t.name} className="bg-white border border-[#E5E7EB] rounded-[12px] p-5 shrink-0 snap-start w-[85vw] sm:w-[380px]">
            <img src={t.image} alt={t.name} className="w-full aspect-[4/3] object-cover rounded-[12px]" />
            <p className="mt-4 text-[15px] text-[#333] leading-relaxed min-h-[110px]">{t.text}</p>
            <p className="mt-3 text-[#F2B705] text-[18px]">★★★★★</p>
            <p className="mt-1 text-[18px] font-bold text-black">{t.name}</p>
            <p className="text-[14px] text-[#5B6470]">{t.car}</p>
          </article>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, i) => (
          <button key={i} aria-label={`Go to review ${i + 1}`} onClick={() => goTo(i)} className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-red-600" : "w-2 bg-[#E5E7EB]"}`} />
        ))}
      </div>
    </div>
  );
}