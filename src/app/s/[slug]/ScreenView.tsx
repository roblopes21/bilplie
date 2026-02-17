"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SCREENS, isValidSlug, type ScreenSlug } from "@/lib/screens";

const TABLET_SLUGS: ScreenSlug[] = ["dashboard", "receber-encomenda", "lista-convidados"];

export default function ScreenView({ slug }: { slug: ScreenSlug }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const current = SCREENS.find((s) => s.slug === slug)!;

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "navigate" && typeof e.data.slug === "string" && isValidSlug(e.data.slug)) {
        router.push(`/s/${e.data.slug}`);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [router]);

  useEffect(() => {
    const update = () => {
      // breakpoint aproximado para tablet landscape
      setIsTablet(window.innerWidth >= 900);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const iframeSrc =
    isTablet && TABLET_SLUGS.includes(slug) ? `/stitch/${slug}-tablet.html` : `/stitch/${slug}.html`;

  return (
    <div className="h-screen flex flex-col bg-background-dark">
      {/* Barra de navegação */}
      <header className="flex-shrink-0 flex items-center justify-between gap-2 px-3 py-2 bg-slate-800 border-b border-slate-700 z-50">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-1 text-sm text-slate-300 hover:text-white py-2 px-3 rounded-lg hover:bg-slate-700"
        >
          ← Voltar
        </button>
        <span className="text-sm font-medium text-slate-200 truncate flex-1 text-center">
          {current.title}
        </span>
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="py-2 px-3 rounded-lg bg-primary text-white text-sm font-medium"
          >
            Menu
          </button>
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                aria-hidden
                onClick={() => setMenuOpen(false)}
              />
              <nav className="absolute right-0 top-full mt-1 w-56 max-h-[70vh] overflow-y-auto rounded-xl bg-slate-800 border border-slate-600 shadow-xl z-50 py-2">
                <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700">
                  Telas
                </div>
                {SCREENS.map((screen) => (
                  <Link
                    key={screen.slug}
                    href={`/s/${screen.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-2.5 text-sm hover:bg-slate-700 ${
                      screen.slug === slug
                        ? "text-primary font-semibold bg-slate-700/50"
                        : "text-slate-200"
                    }`}
                  >
                    {screen.title}
                  </Link>
                ))}
                <div className="border-t border-slate-700 mt-2 pt-2">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-slate-700"
                  >
                    ← Início
                  </Link>
                </div>
              </nav>
            </>
          )}
        </div>
      </header>
      {/* Área de visualização em tela cheia e responsiva */}
      <div className="flex-1 flex justify-center items-stretch overflow-hidden px-0 sm:px-4 lg:px-8">
        <div className="w-full h-full max-w-[1400px] bg-background-dark">
          {/* Iframe com a tela Stitch (mobile ou tablet, conforme largura) */}
          <iframe
            title={current.title}
            src={iframeSrc}
            className="w-full h-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin"
          />
        </div>
      </div>
    </div>
  );
}
