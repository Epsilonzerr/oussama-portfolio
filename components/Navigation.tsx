import { ArrowUpRight } from "lucide-react";
import { copy, type Locale } from "@/data/portfolio";
import { Theme } from "./Theme";
export function Navigation({
  locale,
  slug,
}: {
  locale: Locale;
  slug?: string;
}) {
  const c = copy[locale],
    fr = locale === "fr",
    home = fr ? "/fr" : "/",
    sub = slug ? "/lab/" + slug : "";
  const destinations = ["work", "lab", "experience", "expertise", "contact"];
  const names = [c.nav[0], "Lab", ...c.nav.slice(1)];
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <header className="header">
        <div className="wrap nav">
          <a className="brand" href={home} aria-label="om. Oussama Moustarzik">
            <span className="monogram">
              om<span>.</span>
            </span>
            <span className="brand-name">Oussama Moustarzik</span>
          </a>
          <nav
            className="navlinks"
            aria-label={fr ? "Navigation principale" : "Main navigation"}
          >
            {names.map((name, i) => (
              <a key={name} href={(slug ? home : "") + "#" + destinations[i]}>
                {name}
              </a>
            ))}
          </nav>
          <div className="navright">
            <Theme fr={fr} />
            <nav className="lang" aria-label={c.language}>
              <a
                lang="en"
                hrefLang="en"
                href={sub || "/"}
                aria-current={!fr ? "page" : undefined}
              >
                EN
              </a>
              <a
                lang="fr"
                hrefLang="fr"
                href={"/fr" + sub}
                aria-current={fr ? "page" : undefined}
              >
                FR
              </a>
            </nav>
            <a className="navcv" href={(slug ? home : "") + "#cv"}>
              CV <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
