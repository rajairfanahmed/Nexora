import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { SocialProof } from "@/components/landing/social-proof";
import { CTA } from "@/components/landing/cta";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
       <PublicHeader />
       <Hero />
       <SocialProof />
       <Features />
       <CTA />
       <PublicFooter />
    </main>
  );
}
