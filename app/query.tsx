"use client";
import { useSearchParams } from "next/navigation";
import Gallery from "./gallery";
import { Personalize } from "./cards";
import type { Design } from "@/lib/collection";

export function Categories() {
  const query = useSearchParams();
  return <Gallery other category={query.get("category") ?? undefined} />;
}
export function CardEditor({design,english}:{design:Design;english:boolean}) {
  const lang = useSearchParams().get("lang");
  return <Personalize design={design} english={lang ? lang==="en" : english} />;
}
