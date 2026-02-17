export const SCREENS = [
  { slug: "dashboard", title: "Dashboard Modo Portaria" },
  { slug: "hub-acessos", title: "Hub de Acessos" },
  { slug: "liberar-prestador", title: "Liberar Prestador" },
  { slug: "liberar-visitante", title: "Liberar Visitante" },
  { slug: "receber-encomenda", title: "Receber Encomenda" },
  { slug: "lista-encomendas", title: "Lista de Encomendas" },
  { slug: "confirmar-retirada", title: "Confirmar Retirada" },
  { slug: "detalhes-protocolo", title: "Detalhes do Protocolo (Timeline)" },
  { slug: "festas-eventos", title: "Festas e Eventos" },
  { slug: "lista-convidados", title: "Lista de Convidados Operacional" },
] as const;

export type ScreenSlug = (typeof SCREENS)[number]["slug"];

export const SLUGS: ScreenSlug[] = SCREENS.map((s) => s.slug);

export function isValidSlug(slug: string): slug is ScreenSlug {
  return SLUGS.includes(slug as ScreenSlug);
}
