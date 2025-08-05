import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PromoBanners from "@/components/PromoBanners";
import Awards from "@/components/Awards";
import FeatureCards from "@/components/FeatureCards";
import RoamingSection from "@/components/RoamingSection";
import RefurbShop from "@/components/RefurbShop";
import CustomerReviews from "@/components/CustomerReviews";
import FAQSection from "@/components/FAQSection";
import PaymentAssistance from "@/components/PaymentAssistance";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PromoBanners />
        <Awards />
        <FeatureCards />
        <RoamingSection />
        <RefurbShop />
        <CustomerReviews />
        <FAQSection />
        <PaymentAssistance />
      </main>
      <Footer />
    </div>
  );
}
