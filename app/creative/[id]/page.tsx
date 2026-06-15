import { creatives } from "@/lib/mockData";
import CreativePageClient from "./CreativePageClient";

export function generateStaticParams() {
  return creatives.map((c) => ({ id: c.id }));
}

export default function CreativeDetailPage() {
  return <CreativePageClient />;
}
