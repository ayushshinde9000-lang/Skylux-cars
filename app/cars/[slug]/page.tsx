import Link from "next/link";
import { getCarBySlug } from "@/lib/getCars";
import EmiCalculator from "@/components/EmiCalculator";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default async function CarDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const car = await getCarBySlug(slug);
  if (!car) {
    return <div className="max-w-[1200px] mx-auto px-4 py-16 text-center"><h1 className="text-[24px] font-extrabold">Car not available</h1><Link href="/cars" className="inline-block mt-4 underline font-bold">Back to All Cars</Link></div>;
  }
  const waMsg = `Hi Skylux Cars, I am interested in ${car.year} ${car.name}. Price: ${car.priceLabel}. Please share details.`;
  const waUrl = buildWhatsAppUrl(waMsg);
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      <Link href="/cars" className="text-[14px] font-bold underline">Back to All Cars</Link>
      <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5 mt-4">
        <img src={car.image} alt={car.name} className="w-full aspect-[16/10] object-cover rounded-[12px]" />
        <p className="mt-4 text-[12px] font-bold tracking-widest text-[#0B6FA4]">{car.year} - {car.body} - {car.location}</p>
        <h1 className="mt-2 text-[28px] font-extrabold">{car.name}</h1>
        <p className="text-[15px] text-[#5B6470] mt-2">{car.note}</p>
        <div className="mt-4 bg-[#F4F5F7] rounded-[12px] p-4 flex flex-wrap justify-between gap-3">
          <div><p className="text-[12px] font-bold uppercase tracking-widest text-[#5B6470]">Price</p><p className="text-[24px] font-extrabold text-[#0B6FA4]">{car.priceLabel}</p></div>
          <div className="flex gap-2 flex-wrap items-center"><span className="bg-white rounded-full px-3 py-1.5 text-[12px] font-semibold">{car.year}</span><span className="bg-white rounded-full px-3 py-1.5 text-[12px] font-semibold">{car.km}</span><span className="bg-white rounded-full px-3 py-1.5 text-[12px] font-semibold">{car.fuel}</span><span className="bg-white rounded-full px-3 py-1.5 text-[12px] font-semibold">{car.transmission}</span></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
          <div className="border rounded-[12px] p-4"><p className="text-[12px] font-bold text-[#5B6470]">Fuel</p><p className="font-bold">{car.fuel}</p></div>
          <div className="border rounded-[12px] p-4"><p className="text-[12px] font-bold text-[#5B6470]">Transmission</p><p className="font-bold">{car.transmission}</p></div>
          <div className="border rounded-[12px] p-4"><p className="text-[12px] font-bold text-[#5B6470]">Colour</p><p className="font-bold">{car.color}</p></div>
          <div className="border rounded-[12px] p-4"><p className="text-[12px] font-bold text-[#5B6470]">Owner</p><p className="font-bold">{car.owner}</p></div>
        </div>
        <p className="text-[14px] text-[#5B6470] mt-4">Kilometres: {car.km} - Seats: {car.seats} - Location: {car.location}</p>
        <h2 className="text-[18px] font-extrabold mt-6">Features</h2>
        <ul className="grid sm:grid-cols-2 gap-2 mt-3">{car.features.map((f) => <li key={f} className="text-[14px]">✓ {f}</li>)}</ul>
        <h2 className="text-[18px] font-extrabold mt-6">151-point inspection checklist</h2>
        <p className="text-[14px] text-[#5B6470]">Six inspection groups covering the full 151-point checklist. Report available on visit.</p>
        <div className="mt-5"><EmiCalculator initialPrice={car.priceNum || 800000} /></div>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link href={`/test-drive?car=${encodeURIComponent(car.name)}`} className="bg-[#0A0A0A] text-white rounded-full px-5 py-3 text-[14px] font-bold">Book Test Drive</Link>
          <a href={waUrl} target="_blank" rel="noopener" className="bg-[#25D366] text-white rounded-full px-5 py-3 text-[14px] font-bold">WhatsApp Enquiry</a>
        </div>
      </div>
    </div>
  );
}