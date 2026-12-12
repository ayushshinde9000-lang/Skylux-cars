"use client";
import { useState } from "react";
import { siteSettings } from "@/data/cars";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import Link from "next/link";

export default function VisitUsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const preview = buildEnquiryMessage({ name: name || "[Name]", phone: phone || "[Phone]", message: message || "[Message]" });
  const submit = () => {
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (!/^[0-9]{10}$/.test(phone)) { setError("Please enter valid 10-digit phone."); return; }
    setError("");
    window.open(buildWhatsAppUrl(preview), "_blank");
  };
  return (
    <div className="max-w-[700px] mx-auto px-4 py-8">
      <h1 className="text-[28px] font-extrabold">Visit Us</h1>
      <p className="text-[14px] text-[#5B6470]">{siteSettings.address} - {siteSettings.timing} - Pan-India Delivery</p>
      <div className="bg-white border rounded-[12px] p-5 mt-5">
        <label className="block text-[14px] font-bold">Full Name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Mobile Number</label><input value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))} placeholder="10-digit number" className="mt-1 w-full border rounded-[12px] p-3" />
        <label className="block text-[14px] font-bold mt-4">Message</label><textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Which car are you interested in?" className="mt-1 w-full border rounded-[12px] p-3 min-h-[100px]" />
        {error && <p className="text-red-600 text-[14px] mt-3">{error}</p>}
        <div className="bg-[#F4F5F7] rounded-[12px] p-4 mt-4"><p className="text-[12px] font-bold uppercase tracking-widest text-[#5B6470]">WhatsApp message preview</p><p className="text-[14px] whitespace-pre-line mt-2">{preview}</p></div>
        <button onClick={submit} className="w-full mt-4 bg-[#25D366] text-white rounded-full py-3 font-bold">Send on WhatsApp</button>
        <Link href="/test-drive" className="block text-center mt-3 underline font-bold text-[14px]">Or Book a Test Drive</Link>
      </div>
    </div>
  );
}