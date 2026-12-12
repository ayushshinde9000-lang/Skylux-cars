import Link from "next/link";
import { siteSettings } from "@/data/cars";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white mt-16">
      <div className="max-w-[1200px] mx-auto px-4 py-10">
        <p className="font-black text-[18px]">{siteSettings.brandName}</p>
        <p className="text-[14px] text-[#5B6470] mt-1">{siteSettings.tagline}</p>
        <p className="text-[14px] text-[#5B6470] mt-3">{siteSettings.address} - {siteSettings.timing}</p>
        <p className="text-[14px] text-[#5B6470]">Instagram {siteSettings.instagram}</p>
        <div className="flex flex-wrap gap-4 mt-4 text-[13px] font-semibold">
          <Link href="/">Home</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/test-drive">Test Drive</Link>
          <Link href="/sell-car">Sell Car</Link>
          <Link href="/emi">EMI</Link>
          <Link href="/visit-us">Visit Us</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <p className="text-[12px] text-[#5B6470] mt-6">Demo Sample by AVENIO for Skylux Cars - Not a live booking site. No real payment is collected.</p>
      </div>
    </footer>
  );
}