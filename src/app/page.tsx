"use client";

import { useEffect, useState } from "react";
import { isValidSlug, type ScreenSlug } from "@/lib/screens";

const TABLET_SLUGS: ScreenSlug[] = ["dashboard", "receber-encomenda", "lista-convidados"];

export default function Home() {
  const [slug, setSlug] = useState<ScreenSlug>("dashboard");
  const [isTablet, setIsTablet] = useState(false);

  // Ouve mensagens das telas Stitch (nav.js) para trocar de tela
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "navigate" && typeof e.data.slug === "string" && isValidSlug(e.data.slug)) {
        setSlug(e.data.slug);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  // Responsivo: escolhe variante tablet quando a largura for suficiente
  useEffect(() => {
    const update = () => {
      setIsTablet(window.innerWidth >= 900);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const iframeSrc =
    isTablet && TABLET_SLUGS.includes(slug) ? `/stitch/${slug}-tablet.html` : `/stitch/${slug}.html`;

  return (
    <div className="h-screen flex justify-center items-stretch bg-background-dark px-0 sm:px-4 lg:px-8">
      <div className="w-full h-full max-w-[1400px] bg-background-dark">
        <iframe
          title="Biplie Modo Portaria"
          src={iframeSrc}
          className="w-full h-full border-0 bg-white"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
}
