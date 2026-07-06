import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeClient from "@/components/HomeClient";
import { getHotels } from "@/lib/api";

export default async function HomePage() {
  const hotels = await getHotels();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HomeClient hotels={hotels} />
      </main>
      <Footer />
    </>
  );
}
