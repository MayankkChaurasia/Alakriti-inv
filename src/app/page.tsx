"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedArtist from "@/components/FeaturedArtist";
import EventDetails from "@/components/EventDetails";
import EventHighlights from "@/components/EventHighlights";
import BookingContact from "@/components/BookingContact";
import Footer from "@/components/Footer";

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <main className="min-h-screen bg-black-deep overflow-x-hidden selection:bg-gold/30 selection:text-gold-light">
      <AnimatePresence>
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      <div className={`${showPreloader ? 'h-screen overflow-hidden opacity-0 pointer-events-none' : 'opacity-100'} transition-opacity duration-1000 ease-in`}>
        {!showPreloader && (
          <>
            <Header />
            <Hero />
            <FeaturedArtist />
            <EventDetails />
            <EventHighlights />
            <BookingContact />
            <Footer />
          </>
        )}
      </div>
    </main>
  );
}
