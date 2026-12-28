import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CardEditor } from "../../query";
import { defaultEnglish, aliases, designs, occasions } from "@/lib/collection";

const cards = [...designs, ...occasions];
export function generateStaticParams() {
  return [...cards.map(d => d.id), ...Object.keys(aliases)].map(id => ({id}));
}
export default async function Editor({params}:{params:Promise<{id:string}>}) {
  const { id } = await params;
  const design = cards.find(d => d.id === (aliases[id] || id));
  if (!design) notFound();
  return (
    <Suspense fallback={<p>पत्रिका लोड होत आहे…</p>}>
      <CardEditor design={design} english={id.endsWith("-english") || defaultEnglish(design)} />
    </Suspense>
  );
}
