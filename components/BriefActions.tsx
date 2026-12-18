"use client";
import { useState } from "react";
import { Link2, Printer, Check } from "lucide-react";

export function BriefActions({ fr }: { fr: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [url, setUrl] = useState("");
  const action = fr ? "Copier le lien" : "Copy link";
  async function share() {
    const link = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(link);
      setStatus("copied");
    } catch {
      setUrl(link);
      setStatus("manual");
    }
  }
  return (
    <div className="brief-tools">
      <button onClick={share}>
        {status === "copied" ? (
          <Check size={16} aria-hidden />
        ) : (
          <Link2 size={16} aria-hidden />
        )}
        <span role="status">
          {status === "copied" ? (fr ? "Lien copié" : "Link copied") : action}
        </span>
      </button>
      <button onClick={() => window.print()}>
        <Printer size={16} aria-hidden />
        {fr ? "Imprimer / PDF" : "Print / PDF"}
      </button>
      {status === "manual" && (
        <label>
          {fr ? "Lien à copier" : "Link to copy"}
          <input
            autoFocus
            readOnly
            value={url}
            onFocus={(e) => e.target.select()}
            onClick={(e) => e.currentTarget.select()}
          />
        </label>
      )}
    </div>
  );
}
