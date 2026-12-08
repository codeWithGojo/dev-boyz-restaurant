import Booking from "@/components/Booking";
import Dishes from "@/components/Dishes";
import Events from "@/components/Events";
import { Cursor, FloatingOrder } from "@/components/Extras";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Kitchens from "@/components/Kitchens";
import Loyalty from "@/components/Loyalty";
import Navbar from "@/components/Navbar";
import { Marquee, Numbers } from "@/components/Numbers";
import OrderSheet from "@/components/OrderSheet";
import Owner from "@/components/Owner";
import Pizza from "@/components/Pizza";
import Providers from "@/components/Providers";
import Sunday from "@/components/Sunday";

export default function Page() {
  return (
    <Providers>
      <div className="loader" aria-hidden><span>Dev Boyz</span></div>
      <Navbar />
      <main>
        <Hero />
        <Kitchens />
        <Marquee />
        <Dishes />
        <Pizza />
        <Numbers />
        <Events />
        <Sunday />
        <Loyalty />
        <Owner />
        <Booking />
      </main>
      <Footer />
      <FloatingOrder />
      <OrderSheet />
      <Cursor />
    </Providers>
  );
}
