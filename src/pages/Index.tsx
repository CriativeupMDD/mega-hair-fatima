import HeroSection from "@/components/HeroSection";
import CourseOverview from "@/components/CourseOverview";
import CallToAction from "@/components/CallToAction";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieBanner from "@/components/CookieBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <CourseOverview />
      <CallToAction />
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
    </div>
  );
};

export default Index;
