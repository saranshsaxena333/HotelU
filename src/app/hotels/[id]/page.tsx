import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HotelDetailClient from "@/components/HotelDetailClient";
import { getHotelById } from "@/lib/api";

export default async function HotelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hotel = await getHotelById(id);

  if (!hotel) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-8">
          <Link
            href="/#explore"
            className="inline-flex items-center gap-1.5 text-sm text-cream-dim hover:text-gold-300"
          >
            <ArrowLeft size={15} />
            Back to all stays
          </Link>
        </div>
        <HotelDetailClient hotel={hotel} />
      </main>
      <Footer />
    </>
  );
}
