"use client";
import { useState } from "react";
import type { Interest } from "@/lib/content";
import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { Industries } from "@/components/sections/industries";
import { Process } from "@/components/sections/process";
import { Why } from "@/components/sections/why";
import { TechStack } from "@/components/sections/tech-stack";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  const [interest, setInterest] = useState<Interest>("general");
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Services onSelect={setInterest} />
        {/* Keep links to the previous homepage sections working. */}
        <div id="products" aria-hidden="true" />
        <Work onSelect={setInterest} />
        <Industries />
        <Process />
        <div id="about" aria-hidden="true" />
        <Why />
        <TechStack />
        <Faq />
        <div id="contact" aria-hidden="true" />
        <Contact interest={interest} onSelect={setInterest} />
      </main>
      <Footer />
    </>
  );
}
