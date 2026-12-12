import { siteSettings } from "@/data/cars";

export function buildWhatsAppUrl(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || siteSettings.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildTestDriveMessage(data: { name: string; phone: string; car: string; date: string; slot: string }) {
  return `Hi Skylux Cars, I want to book a test drive for ${data.car}.\nName: ${data.name}\nPhone: ${data.phone}\nDate: ${data.date}\nTime: ${data.slot}`;
}

export function buildSellCarMessage(data: { name: string; phone: string; model: string; year: string; km: string; price: string }) {
  return `Hi Skylux Cars, I want to sell my car.\nName: ${data.name}\nPhone: ${data.phone}\nCar Model: ${data.model}\nYear: ${data.year}\nKM Driven: ${data.km}\nExpected Price: ${data.price}`;
}

export function buildEnquiryMessage(data: { name: string; phone: string; message: string }) {
  return `Hi Skylux Cars, I have an enquiry.\nName: ${data.name}\nPhone: ${data.phone}\nMessage: ${data.message}`;
}