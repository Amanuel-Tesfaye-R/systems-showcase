import { notFound } from "next/navigation";
import { SYSTEMS, type SystemSlug } from "@/data/systems";
import { ShowcaseBar } from "@/components/ShowcaseBar";
import { IgabiaApp } from "@/systems/igabia/IgabiaApp";
import { EfmsApp } from "@/systems/efms/EfmsApp";
import { BakeryApp } from "@/systems/bakery/BakeryApp";
import { NikisatApp } from "@/systems/nikisat/NikisatApp";
import { FafreshApp } from "@/systems/fafresh/FafreshApp";

export function generateStaticParams() {
  return SYSTEMS.map((s) => ({ slug: s.slug }));
}

function renderRealSystem(slug: SystemSlug) {
  switch (slug) {
    case "igabia":
      return <IgabiaApp />;
    case "efms":
      return <EfmsApp />;
    case "bakery":
      return <BakeryApp />;
    case "nikisat":
      return <NikisatApp />;
    case "fafresh":
      return <FafreshApp />;
  }
}

export default async function SystemLivePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sys = SYSTEMS.find((s) => s.slug === slug);
  if (!sys) notFound();

  return (
    <>
      {renderRealSystem(sys.slug)}
      <ShowcaseBar activeSlug={sys.slug} />
    </>
  );
}
