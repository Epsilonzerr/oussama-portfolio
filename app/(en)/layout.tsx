import { Shell, metadataFor } from "@/components/Shell";
import "../globals.css";
import "../lab.css";
export const metadata = metadataFor("en");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="en">{children}</Shell>;
}
