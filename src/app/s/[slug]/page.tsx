import { notFound } from "next/navigation";
import { isValidSlug, SCREENS } from "@/lib/screens";
import ScreenView from "./ScreenView";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return SCREENS.map((s) => ({ slug: s.slug }));
}

export default async function ScreenPage({ params }: Props) {
  const { slug } = await params;
  if (!isValidSlug(slug)) notFound();
  return <ScreenView slug={slug} />;
}
