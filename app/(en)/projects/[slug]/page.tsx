import { Study, studyMeta } from "@/components/Study";
import { studyRoutes } from "@/data/studies";
import type { Params } from "@/data/lab";
export const dynamicParams = false;
export function generateStaticParams() {
  return studyRoutes();
}
export async function generateMetadata({ params }: Params) {
  return studyMeta("en", (await params).slug);
}
export default async function Page({ params }: Params) {
  return <Study locale="en" slug={(await params).slug} />;
}
