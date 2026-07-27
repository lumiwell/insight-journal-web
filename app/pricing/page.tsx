import PricingSection from "@/components/shared/PricingSection";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background pt-[80px] pb-20">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
        <PricingSection source="pricing_page" />
      </div>
    </main>
  );
}
