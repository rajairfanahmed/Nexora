"use client"

import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { Check, X } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

export default function PricingPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-blue-500/30">
       <PublicHeader />
       
       {/* Hero Section */}
       <section className="relative pt-40 pb-20 px-4 text-center overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
         
         <div className="relative z-10 container mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 relative inline-block">
                Simple, transparent <br />
                <span className="text-white/40">pricing.</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
                No monthly fees. No hidden costs. We only make money when you do.
            </p>
         </div>
       </section>

       {/* Pricing Card */}
       <section className="container mx-auto px-4 pb-20">
         <div className="max-w-4xl mx-auto">
            <Card className="relative overflow-hidden bg-[#0A0A0A]/90 border-white/10 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <div className="text-[200px] font-bold leading-none tracking-tighter">5%</div>
                </div>

                <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 border border-blue-500/20">
                            Creator Plan
                        </div>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-6xl font-bold tracking-tighter">5%</span>
                            <span className="text-xl text-white/50">flat fee</span>
                        </div>
                        <p className="text-white/70 mb-8 leading-relaxed">
                            You keep 95% of everything you earn. We handle payments, hosting, and support so you can focus on creating.
                        </p>
                        <MagneticButton className="w-full py-4 bg-white text-black text-center rounded-xl font-bold hover:scale-[1.02] transition-transform">
                            Get Started Free
                        </MagneticButton>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold mb-4 text-white/90">Everything included:</h3>
                        {[
                            "Unlimited Subscribers",
                            "Unlimited Video & Audio Uploads",
                            "Community & Commenting Tools",
                            "Advanced Analytics Dashboard",
                            "Global Payouts (Stripe Connect)",
                            "Mobile-Optimized Profile",
                            "Direct Messaging",
                            "Zero Monthly Fees"
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 text-white/70">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
                                    <Check className="w-3.5 h-3.5 text-white" />
                                </div>
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
         </div>
       </section>

       {/* Comparison */}
       <section className="container mx-auto px-4 pb-32">
            <div className="max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold mb-8 text-center">How we compare</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="p-6 bg-white/5 border-white/10 rounded-2xl md:scale-105 z-10 border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                        <div className="text-xl font-bold mb-2">Nexora</div>
                        <div className="text-4xl font-bold text-blue-400 mb-4">5%</div>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-400" /> Best-in-class UI</li>
                            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-400" /> Instant Payouts</li>
                        </ul>
                    </Card>
                    <Card className="p-6 bg-black/40 border-white/5 rounded-2xl opacity-70 hover:opacity-100 transition-opacity">
                        <div className="text-xl font-bold mb-2 text-white/70">Competitor P</div>
                        <div className="text-4xl font-bold text-white/40 mb-4">8-12%</div>
                        <p className="text-sm text-white/40">Plus hidden payment processing fees.</p>
                    </Card>
                    <Card className="p-6 bg-black/40 border-white/5 rounded-2xl opacity-70 hover:opacity-100 transition-opacity">
                        <div className="text-xl font-bold mb-2 text-white/70">Competitor O</div>
                        <div className="text-4xl font-bold text-white/40 mb-4">20%</div>
                        <p className="text-sm text-white/40">High fees for similar features.</p>
                    </Card>
                </div>
            </div>
       </section>

       {/* FAQ */}
       <section className="container mx-auto px-4 pb-32">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
                {[
                    { q: "When do I get paid?", a: "Payouts are processed daily via Stripe Connect. Once your balance settles (usually 2-3 rolling days), it is sent directly to your bank account." },
                    { q: "Are there any other fees?", a: "We charge a flat 5% platform fee. Stripe payment processing fees (typically 2.9% + 30¢) still apply, as they do on any platform." },
                    { q: "Can I offer free content?", a: "Absolutely. You can have free posts, public previews, or even a completely free tier to build your mailing list." },
                    { q: "Do I own my content?", a: "100%. You retain full ownership of all your intellectual property and subscriber data. You can export your list anytime." }
                ].map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border border-white/10 rounded-xl bg-white/5 px-6">
                        <AccordionTrigger className="text-lg hover:no-underline">{faq.q}</AccordionTrigger>
                        <AccordionContent className="text-white/60 text-base leading-relaxed">
                            {faq.a}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
         </div>
       </section>

       <PublicFooter />
    </main>
  );
}
