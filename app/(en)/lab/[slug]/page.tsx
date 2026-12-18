import { Lab, labMeta } from "@/components/Lab";
import { routes, type Params } from "@/data/lab";
export const dynamicParams = false;
export function generateStaticParams() {
  return routes();
}
export async function generateMetadata({ params }: Params) {
  return labMeta("en", (await params).slug);
}
export default async function Page({ params }: Params) {
  return <Lab locale="en" slug={(await params).slug} />;
}
