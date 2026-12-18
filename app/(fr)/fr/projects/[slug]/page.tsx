import { Study, studyMeta } from "@/components/Study";
import { studyRoutes } from "@/data/studies";
import type { Params } from "@/data/lab";
export const dynamicParams = false;
export function generateStaticParams() {
  return studyRoutes();
}
export async function generateMetadata({ params }: Params) {
  return studyMeta("fr", (await params).slug);
}
export default async function Page({ params }: Params) {
  return <Study locale="fr" slug={(await params).slug} />;
}
