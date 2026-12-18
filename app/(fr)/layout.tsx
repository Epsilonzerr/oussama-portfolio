import { Shell, metadataFor } from "@/components/Shell";
import "../globals.css";
import "../lab.css";
export const metadata = metadataFor("fr");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="fr">{children}</Shell>;
}
