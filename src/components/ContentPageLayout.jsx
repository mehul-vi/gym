import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ContactSection from "./ContactSection";

const ContentPageLayout = () => {
  return (
    <div className="min-h-screen bg-[#08080A] text-zinc-100">
      <Navbar />
      <main className="pt-20">
        <Outlet />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default ContentPageLayout;