"use client";

import { ImmersiveHero } from "@/components/immersive-hero";
import { AnimatedBackground } from "@/components/animated-background";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { LogikTerbatas } from "@/components/sections/logik-terbatas";
import { BimbinganMutlak } from "@/components/sections/bimbingan-mutlak";
import { HorizontalScroll } from "@/components/horizontal-scroll";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] relative">
      <AnimatedBackground />
      <ImmersiveHero
        logoText="TADABBUR"
        navLinks={[
          { label: "Collection", href: "#" },
          { label: "Lookbook", href: "#" },
          { label: "About", href: "#" },
          { label: "Contact", href: "#" },
        ]}
        mainText="Tadabbur mengajak kita berhenti seketika merenung dengan hati,
sebelum membuat penilaian dan kesimpulan.
Kerana di sebalik perkara yang tidak terjangkau oleh akal,
tersimpan hikmah yang menanti untuk disedari."
        readMoreLink="#"
        imageSrc="/assets/char1.png"
        secondImageSrc="/assets/char4.png"
        imageAlt="Karakter 1"
        overlayText={{
          part1: "LOGIK",
          part2: "TERBATAS",
        }}
        socialLinks={[
          { icon: Instagram, href: "#" },
          { icon: Facebook, href: "#" },
          { icon: Twitter, href: "#" },
        ]}
        locationText="Jakarta, ID"
      />

      <HorizontalScroll>
        <LogikTerbatas />
        <BimbinganMutlak />
      </HorizontalScroll>
    </main>
  );
}
