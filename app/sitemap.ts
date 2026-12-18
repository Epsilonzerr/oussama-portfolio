import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";
export default function sitemap():MetadataRoute.Sitemap {return ["/","/fr"].map(path=>({url:site+path,alternates:{languages:{en:site+"/",fr:site+"/fr"}}}));}
