"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { fetchWithAuth } from "@/lib/api";

export default function PricingSection({ source = "landing_page" }: { source?: string }) {
  const router = useRouter();
  const { user } = useAuth();

  const [paymentError, setPaymentError] = useState("");
  const [isSubscribing, setIsSubscribing] = useState<string | null>(null);

  const handleSubscribe = async (priceId: string | undefined) => {
    if (!priceId) return;
    if (!user) {
      router.push('/login?returnTo=%2Fpricing');
      return;
    }
    
    setPaymentError("");
    setIsSubscribing(priceId);
    
    try {
      const response = await fetchWithAuth("/api/v1/payments/create-checkout", {
        method: "POST",
        body: JSON.stringify({ 
          price_id: priceId, 
          return_url: window.location.origin + "/chat",
          cancel_url: window.location.origin + "/pricing",
          source: source
        }),
      });
      
      const data = await response.json();
      
      if (data?.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        console.error("Backend returned error:", data?.detail);
        setPaymentError("支付服务暂时繁忙，请稍后重试");
        setIsSubscribing(null);
      }
    } catch (error: any) {
      console.error("Error creating checkout:", error);
      setPaymentError("创建支付请求失败，请检查网络连接");
      setIsSubscribing(null);
    }
  };

  return (
    <section id="pricing" className={`${source === 'pricing_page' ? 'pt-12 pb-24' : 'py-24'} px-4 sm:px-6 w-full`}>
      <div className="text-center mb-16 w-full max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-sage-dark mb-4">按需购买，没有订阅压力</h2>
        <p className="text-sage-muted text-lg font-medium">「一杯咖啡的价格，换一次与内心的深度对话」</p>
        
        {paymentError && (
          <div className="mt-8 mx-auto max-w-md p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
            {paymentError}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6 sm:gap-8 w-full max-w-5xl mx-auto items-center">
        {/* Tier 1: 体验包 */}
        <div className="bg-white p-8 rounded-[2rem] border border-sage-light shadow-sm flex flex-col h-full hover:shadow-md transition-shadow relative z-0">
          <h3 className="text-xl font-bold text-sage-dark mb-2 flex items-center gap-2">🌱 体验包</h3>
          <p className="text-sage-muted text-sm mb-6">先试试看，几乎无负担</p>
          <div className="mb-4">
            <span className="text-4xl font-bold text-sage-dark">$3.99</span>
          </div>
          <ul className="text-sm text-sage-dark/80 space-y-3 mb-8">
             <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 4 次完整的情绪梳理</li>
             <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 4 篇深度洞察日记</li>
          </ul>
          <button 
            onClick={() => handleSubscribe(process.env.NEXT_PUBLIC_DODO_PRICE_INK_4)} 
            disabled={isSubscribing === process.env.NEXT_PUBLIC_DODO_PRICE_INK_4}
            className="mt-auto w-full py-3 rounded-full font-medium border-2 border-sage-primary text-sage-primary hover:bg-sage-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubscribing === process.env.NEXT_PUBLIC_DODO_PRICE_INK_4 ? "正在连接..." : "立即购买"}
          </button>
        </div>

        {/* Tier 2: 成长包 (Recommended) */}
        <div className="bg-sage-dark p-8 rounded-[2rem] shadow-2xl relative overflow-hidden flex flex-col h-full transform md:scale-105 border border-sage-primary/30 z-10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sage-primary/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">🌿 成长包</h3>
              <span className="bg-sage-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">最受欢迎</span>
            </div>
            <p className="text-white/70 text-sm mb-6">适合两周的觉察练习</p>
            <div className="mb-4 flex items-end gap-3">
              <span className="text-4xl font-bold text-white">$9.99</span>
              <span className="bg-white text-sage-dark px-2.5 py-1 rounded-md text-sm font-bold mb-1 shadow-sm">省 17%</span>
            </div>
            <ul className="text-sm text-white/90 space-y-3 mb-8">
               <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 12 次完整的情绪梳理</li>
               <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 12 篇深度洞察日记</li>
               <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 基于日记继续对话</li>
            </ul>
            <button 
              onClick={() => handleSubscribe(process.env.NEXT_PUBLIC_DODO_PRICE_INK_12)} 
              disabled={isSubscribing === process.env.NEXT_PUBLIC_DODO_PRICE_INK_12}
              className="mt-auto w-full py-3 rounded-full font-bold bg-sage-primary text-white hover:bg-[#7a9179] transition-colors shadow-lg shadow-sage-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubscribing === process.env.NEXT_PUBLIC_DODO_PRICE_INK_12 ? "正在连接..." : "立即购买"}
            </button>
          </div>
        </div>

        {/* Tier 3: 深耕包 */}
        <div className="bg-white p-8 rounded-[2rem] border border-sage-light shadow-sm flex flex-col h-full hover:shadow-md transition-shadow relative z-0">
          <h3 className="text-xl font-bold text-sage-dark mb-2 flex items-center gap-2">🌳 深耕包</h3>
          <p className="text-sage-muted text-sm mb-6">单价最低，适合长期练习</p>
          <div className="mb-4 flex items-end gap-3">
            <span className="text-4xl font-bold text-sage-dark">$19.99</span>
            <span className="bg-sage-primary text-white px-2.5 py-1 rounded-md text-sm font-bold mb-1 shadow-sm">省 34%</span>
          </div>
          <ul className="text-sm text-sage-dark/80 space-y-3 mb-8">
             <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 30 次完整的情绪梳理</li>
             <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 30 篇深度洞察日记</li>
             <li className="flex gap-2 items-center"><CheckCircle2 className="text-sage-primary shrink-0" size={18} /> 基于日记继续对话</li>
          </ul>
          <button 
            onClick={() => handleSubscribe(process.env.NEXT_PUBLIC_DODO_PRICE_INK_30)} 
            disabled={isSubscribing === process.env.NEXT_PUBLIC_DODO_PRICE_INK_30}
            className="mt-auto w-full py-3 rounded-full font-medium border-2 border-sage-primary text-sage-primary hover:bg-sage-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubscribing === process.env.NEXT_PUBLIC_DODO_PRICE_INK_30 ? "正在连接..." : "立即购买"}
          </button>
        </div>
      </div>
    </section>
  );
}
