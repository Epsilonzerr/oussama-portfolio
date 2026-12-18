import { Brief, briefMeta } from "@/components/Brief";
import { briefRoutes } from "@/data/briefs";
import type { Params } from "@/data/lab";
export const dynamicParams = false;
export function generateStaticParams() {
  return briefRoutes();
}
export async function generateMetadata({ params }: Params) {
  return briefMeta("en", (await params).slug);
}
export default async function Page({ params }: Params) {
  return <Brief locale="en" slug={(await params).slug} />;
}
