import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { SongsSection } from "@/components/SongsSection";
import { FanClub } from "@/components/FanClub";
import { University } from "@/components/University";
import { SocialProof } from "@/components/SocialProof";
import { Investors } from "@/components/Investors";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function App() {
  return (
    <div className="min-h-screen bg-[#121217]">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <SongsSection />
        <FanClub />
        <University />
        <SocialProof />
        <Investors />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}

export default App;
