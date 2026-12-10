
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import Intro from "@/components/Intro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import History from "@/components/History";
import About from "@/components/About";

const Pooja = dynamic(() => import("@/components/Pooja"));
const Timing = dynamic(() => import("@/components/Timing"));
const Ulsavam = dynamic(() => import("@/components/Ulsavam"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));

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
