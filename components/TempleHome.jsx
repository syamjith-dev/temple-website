
"use client";

import { useState } from "react";

import Intro from "@/components/Intro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import History from "@/components/History";
import About from "@/components/About";
import Pooja from "@/components/Pooja";
import Timing from "@/components/Timing";
import Ulsavam from "@/components/Ulsavam";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function TempleHome() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <>
      {!introFinished && (
        <Intro onComplete={() => setIntroFinished(true)} />
      )}

      <Navbar />

      <main>
        <Hero />
        <History />
        <About />
        <Pooja />
        <Timing />
        <Ulsavam />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
