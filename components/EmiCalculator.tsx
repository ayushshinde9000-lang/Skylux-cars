"use client";
import { useState } from "react";

export default function EmiCalculator({ initialPrice = 800000 }: { initialPrice?: number }) {
  const [price, setPrice] = useState(initialPrice);
  const [down, setDown] = useState(Math.round(initialPrice * 0.25));
  const [months, setMonths] = useState(60);
  const principal = Math.max(price - down, 0);
  const r = 9.5 / 12 / 100;
  const emi = principal > 0 ? Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)) : 0;
  const totalPayable = emi * months + down;
  const totalInterest = Math.max(totalPayable - price, 0);
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5">
      <label className="block text-[14px] font-bold">Car Price (Rs)</label>
      <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-1 w-full border border-[#E5E7EB] rounded-[12px] p-3" />
      <label className="block text-[14px] font-bold mt-4">Down Payment (Rs)</label>
      <input type="number" value={down} onChange={(e) => setDown(Number(e.target.value))} className="mt-1 w-full border border-[#E5E7EB] rounded-[12px] p-3" />
      <label className="block text-[14px] font-bold mt-4">Tenure: {months} months</label>
      <input type="range" min={12} max={84} step={12} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full mt-2" />
      <div className="mt-6 bg-[#F4F5F7] rounded-[12px] p-4">
        <p className="text-[12px] font-bold uppercase tracking-widest text-[#5B6470]">Estimated Monthly EMI - 9.5% p.a.</p>
        <p className="text-[28px] font-extrabold text-[#0B6FA4] mt-1">Rs {emi.toLocaleString("en-IN")} / month</p>
        <div className="grid grid-cols-3 gap-3 mt-4 text-center">
          <div><p className="text-[12px] text-[#5B6470]">Loan Amount</p><p className="font-bold">Rs {principal.toLocaleString("en-IN")}</p></div>
          <div><p className="text-[12px] text-[#5B6470]">Total Interest</p><p className="font-bold">Rs {totalInterest.toLocaleString("en-IN")}</p></div>
          <div><p className="text-[12px] text-[#5B6470]">Total Payable</p><p className="font-bold">Rs {totalPayable.toLocaleString("en-IN")}</p></div>
        </div>
      </div>
      <p className="text-[12px] text-[#5B6470] mt-3">EMI = P x r x (1+r)^n / ((1+r)^n - 1). This is a demo estimate. Final approval depends on lender checks and documentation.</p>
    </div>
  );
}