import { Brief, briefMeta } from "@/components/Brief";
import { briefRoutes } from "@/data/briefs";
import type { Params } from "@/data/lab";
export const dynamicParams = false;
export function generateStaticParams() {
  return briefRoutes();
}
export async function generateMetadata({ params }: Params) {
  return briefMeta("fr", (await params).slug);
}
export default async function Page({ params }: Params) {
  return <Brief locale="fr" slug={(await params).slug} />;
}
