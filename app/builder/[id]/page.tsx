import { creatives } from "@/lib/mockData";
import BuilderPageClient from "./BuilderPageClient";

export function generateStaticParams() {
  return creatives.map((c) => ({ id: c.id }));
}

export default function BuilderPage() {
  return <BuilderPageClient />;
}
