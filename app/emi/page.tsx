import EmiCalculator from "@/components/EmiCalculator";

export default function EmiPage() {
  return (
    <div className="max-w-[700px] mx-auto px-4 py-8">
      <h1 className="text-[28px] font-extrabold">EMI Calculator</h1>
      <p className="text-[14px] text-[#5B6470]">Plan the drive. Know the number. Interest is fixed at 9.5% per annum for this demo estimate.</p>
      <div className="mt-5"><EmiCalculator initialPrice={800000} /></div>
    </div>
  );
}