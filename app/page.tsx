import Navbar from "@/components/Navbar";
import ChatHero from "@/components/ChatHero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ChatHero />
      <Footer />
    </div>
  );
}
