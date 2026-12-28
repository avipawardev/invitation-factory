import { Suspense } from "react";
import { Categories } from "../query";

export default function Templates() {
  return <Suspense fallback={<p>नमुने लोड होत आहेत…</p>}><Categories /></Suspense>;
}
