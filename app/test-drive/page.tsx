"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { cars } from "@/data/cars";
import { buildTestDriveMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

function TestDriveForm() {
  const params = useSearchParams();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState(params.get("car") || cars[0].name);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("11 AM - 12 PM");
  const [error, setError] = useState("");
  const message = buildTestDriveMessage({ name: name || "[Your Name]", phone: phone || "[Phone]", car, date: date || "[Date]", slot });
  const submit = () => {
    if (!name.trim()) { setError("Please enter your full name."); return; }
    if (!/^[0-9]{10}$/.test(phone)) { setError("Please enter a valid 10-digit phone number."); return; }
    if (!date) { setError("Please select a date."); return; }
    setError("");
    window.open(buildWhatsAppUrl(message), "_blank");
  };
  return (
    <div className="max-w-[700px] mx-auto px-4 py-8">
      <h1 className="text-[28px] font-extrabold">Book a Test Drive</h1>
      <p className="text-[14px] text-[#5B6470]">Choose a car and a time. Your details go only to WhatsApp. Nothing is saved in our database.</p>
      <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5 mt-5">
        <label className="block text-[14px] font-bold">Full Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Mobile Number</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))} placeholder="10-digit mobile number" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Select Car</label>
        <select value={car} onChange={(e) => setCar(e.target.value)} className="mt-1 w-full border rounded-[12px] p-3">{cars.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}</select>
        <label className="block text-[14px] font-bold mt-4">Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Time Slot</label>
        <select value={slot} onChange={(e) => setSlot(e.target.value)} className="mt-1 w-full border rounded-[12px] p-3"><option>10 AM - 11 AM</option><option>11 AM - 12 PM</option><option>12 PM - 1 PM</option><option>3 PM - 4 PM</option><option>4 PM - 5 PM</option><option>5 PM - 6 PM</option></select>
        {error && <p className="text-red-600 text-[14px] mt-3">{error}</p>}
        <div className="bg-[#F4F5F7] rounded-[12px] p-4 mt-5">
          <p className="text-[12px] font-bold uppercase tracking-widest text-[#5B6470]">WhatsApp message preview</p>
          <p className="text-[14px] whitespace-pre-line mt-2">{message}</p>
        </div>
        <button onClick={submit} className="w-full mt-4 bg-[#25D366] text-white rounded-full py-3 font-bold">Send on WhatsApp</button>
        <p className="text-[12px] text-[#5B6470] mt-3">We will use your number only to contact you about this test drive. Pressing the button opens WhatsApp. Please press the green send button inside WhatsApp.</p>
      </div>
    </div>
  );
}
export default function TestDrivePage() { return <Suspense><TestDriveForm /></Suspense>; }