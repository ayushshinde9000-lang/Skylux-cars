"use client";
import { useState } from "react";
import { buildSellCarMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export default function SellCarPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [km, setKm] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const message = buildSellCarMessage({ name: name || "[Name]", phone: phone || "[Phone]", model: model || "[Model]", year: year || "[Year]", km: km || "[KM]", price: price || "[Price]" });
  const submit = () => {
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (!/^[0-9]{10}$/.test(phone)) { setError("Please enter a valid 10-digit phone number."); return; }
    if (!model.trim()) { setError("Please enter car model."); return; }
    setError("");
    window.open(buildWhatsAppUrl(message), "_blank");
  };
  return (
    <div className="max-w-[700px] mx-auto px-4 py-8">
      <h1 className="text-[28px] font-extrabold">Sell Your Car</h1>
      <p className="text-[14px] text-[#5B6470]">Share the essentials. We will arrange a free valuation. Photo uploads are not available yet. Please keep your car photos ready for the valuation call.</p>
      <div className="bg-white border rounded-[12px] p-5 mt-5">
        <label className="block text-[14px] font-bold">Full Name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Mobile Number</label><input value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))} placeholder="10-digit number" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Car Model</label><input value={model} onChange={(e) => setModel(e.target.value)} placeholder="e.g. Honda City" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Year</label><input value={year} onChange={(e) => setYear(e.target.value)} placeholder="e.g. 2019" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">KM Driven</label><input value={km} onChange={(e) => setKm(e.target.value)} placeholder="e.g. 48,000" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Expected Price</label><input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. Rs 6,50,000" className="mt-1 w-full border rounded-[12px] p-3" />
        {error && <p className="text-red-600 text-[14px] mt-3">{error}</p>}
        <div className="bg-[#F4F5F7] rounded-[12px] p-4 mt-5"><p className="text-[12px] font-bold uppercase tracking-widest text-[#5B6470]">WhatsApp message preview</p><p className="text-[14px] whitespace-pre-line mt-2">{message}</p></div>
        <button onClick={submit} className="w-full mt-4 bg-[#25D366] text-white rounded-full py-3 font-bold">Send on WhatsApp</button>
      </div>
    </div>
  );
}