import Link from "next/link";
import { siteSettings } from "@/data/cars";
import { getFeaturedCars } from "@/lib/getCars";
import CarCarousel from "@/components/CarCarousel";
import BrandCarousel from "@/components/BrandCarousel";
import TestimonialCarousel from "@/components/TestimonialCarousel";

export default async function Home() {
  const featured = await getFeaturedCars();
  return (
    <div>
      <section className="bg-white">
        <div className="max-w-[1200px] mx-auto px-4 py-12 md:py-16">
          <p className="text-[12px] font-bold tracking-widest text-[#0B6FA4]">PREMIUM PRE-OWNED CARS - PUNE</p>
          <h1 className="mt-3 text-[32px] md:text-[48px] font-black leading-tight">We Provide the Best in<br />Premium Pre-Owned Cars.</h1>
          <p className="mt-4 text-[15px] text-[#5B6470] max-w-[600px]">Certified cars. Transparent history. Pan-India delivery. Drive SMART. Drive SKYLUX!</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/cars" className="bg-[#0A0A0A] text-white rounded-full px-5 py-3 text-[14px] font-bold">View Cars</Link>
            <Link href="/sell-car" className="border border-[#0A0A0A] rounded-full px-5 py-3 text-[14px] font-bold">Sell Your Car</Link>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-10 max-w-[600px]">
            <div><p className="text-[22px] font-black">14K+</p><p className="text-[12px] text-[#5B6470]">Instagram followers</p></div>
            <div><p className="text-[22px] font-black">260+</p><p className="text-[12px] text-[#5B6470]">Instagram posts</p></div>
            <div><p className="text-[22px] font-black">100%</p><p className="text-[12px] text-[#5B6470]">Transparency</p></div>
          </div>
        </div>
      </section>
      <section className="max-w-[1200px] mx-auto px-4 mt-12">
        <h2 className="text-[24px] md:text-[32px] font-extrabold">Featured Cars</h2>
        <p className="text-[14px] text-[#5B6470] mt-1">Hand-picked, inspected and ready to drive home.</p>
        <div className="mt-5"><CarCarousel cars={featured} /></div>
        <Link href="/cars" className="inline-block mt-5 border border-[#0A0A0A] rounded-full px-5 py-2.5 text-[14px] font-bold bg-white">View All Cars</Link>
      </section>
      <section className="max-w-[1200px] mx-auto px-4 mt-12">
        <h2 className="text-[24px] md:text-[32px] font-extrabold">Why Skylux</h2>
        <p className="text-[14px] text-[#5B6470] mt-1">Buying a pre-owned car should feel calm and clear.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-5">
          <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5"><p className="font-bold">Certified Inspection</p><p className="text-[14px] text-[#5B6470] mt-2">151-point checklist, full report before you decide.</p></div>
          <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5"><p className="font-bold">Transparent History</p><p className="text-[14px] text-[#5B6470] mt-2">Service records, ownership trail, no hidden details.</p></div>
          <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5"><p className="font-bold">Help Till Delivery</p><p className="text-[14px] text-[#5B6470] mt-2">Test drive, EMI, papers, Pan-India delivery support.</p></div>
        </div>
      </section>
      <section className="max-w-[1200px] mx-auto px-4 mt-12">
        <h2 className="text-[24px] md:text-[32px] font-extrabold">Brands we offer</h2>
        <p className="text-[14px] text-[#5B6470] mt-1">Tap a brand to see its cars.</p>
        <div className="mt-5"><BrandCarousel /></div>
      </section>
      <section className="bg-white mt-12 py-10">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-[24px] md:text-[32px] font-extrabold">What our customers say</h2>
          <div className="mt-5"><TestimonialCarousel /></div>
        </div>
      </section>
      <section className="max-w-[1200px] mx-auto px-4 mt-12">
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-6 flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="text-[20px] font-extrabold">Know your monthly EMI</h2><p className="text-[14px] text-[#5B6470]">Plan the drive. Know the number.</p></div>
          <Link href="/emi" className="bg-[#0A0A0A] text-white rounded-full px-5 py-3 text-[14px] font-bold">Calculate EMI</Link>
        </div>
      </section>
      <section className="max-w-[1200px] mx-auto px-4 mt-8">
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-6">
          <h2 className="text-[20px] font-extrabold">Visit the showroom</h2>
          <p className="text-[14px] text-[#5B6470] mt-1">{siteSettings.address} - {siteSettings.timing}</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link href="/visit-us" className="bg-[#0A0A0A] text-white rounded-full px-5 py-2.5 text-[14px] font-bold">Book a Visit</Link>
            <Link href="/test-drive" className="border rounded-full px-5 py-2.5 text-[14px] font-bold">Book Test Drive</Link>
          </div>
        </div>
      </section>
    </div>
  );
}