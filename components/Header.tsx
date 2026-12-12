import Link from "next/link";
import { siteSettings } from "@/data/cars";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="font-black text-[18px] tracking-tight">
          {siteSettings.brandName}
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-[14px] font-semibold">
          <Link href="/">Home</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/sell-car">Sell Car</Link>
          <Link href="/emi">EMI</Link>
          <Link href="/visit-us">Visit Us</Link>
        </nav>
        <Link href="/test-drive" className="bg-[#0A0A0A] text-white rounded-full px-4 py-2 text-[13px] font-bold whitespace-nowrap">
          Book Test Drive
        </Link>
      </div>
      <div className="md:hidden border-t border-[#E5E7EB] flex gap-4 px-4 py-2 text-[13px] font-semibold overflow-x-auto whitespace-nowrap">
        <Link href="/">Home</Link>
        <Link href="/cars">Cars</Link>
        <Link href="/sell-car">Sell Car</Link>
        <Link href="/emi">EMI</Link>
        <Link href="/visit-us">Visit Us</Link>
      </div>
    </header>
  );
}