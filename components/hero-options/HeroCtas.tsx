import Link from "next/link";
import { site } from "@/lib/site";

export function HeroCtas({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <Link href="/contact" className="btn">
        Get a Quote
      </Link>
      <a href={`tel:${site.phoneTel}`} className="btn btn-line">
        {site.phoneDisplay}
      </a>
    </div>
  );
}
