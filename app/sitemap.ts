import { briefs } from "@/data/briefs";
import { studies } from "@/data/studies";
import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";
import { demos } from "@/data/lab";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...briefs.map((b) => "/profile/" + b.slug),
    ...studies.map((s) => "/projects/" + s.slug),
    ...demos.map((d) => "/lab/" + d.slug),
  ].flatMap((path) => {
    const en = site + (path || "/"),
      fr = site + "/fr" + path;
    return [en, fr].map((url) => ({
      url,
      alternates: { languages: { en, fr } },
    }));
  });
}
