import { ArrowUpRight } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant-info";
import { cn } from "@/lib/utils";

export function DarkMap({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "dark-map group relative overflow-hidden rounded-2xl border border-gold-500/20",
        className,
      )}
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3109.0158747144096!2d-77.62838372404514!3d38.80918955190406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b6663ed9b3a43d%3A0x4e7906afdc065683!2s6826%20Piedmont%20Center%20Plaza%2C%20Gainesville%2C%20VA%2020155%2C%20USA!5e0!3m2!1sen!2snp!4v1793744817267!5m2!1sen!2snp"
        title={`Map showing the location of ${restaurantInfo.name}`}
        width="600"
        height="450"
        loading="lazy"
        className="h-full min-h-64 w-full grayscale-0"
      ></iframe>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
      <a
        href={restaurantInfo.mapDirectionsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-gold-500/50 bg-charcoal-950/85 px-4 py-2 text-xs font-medium uppercase tracking-widest text-gold-300 backdrop-blur transition-colors hover:bg-gold-500 hover:text-charcoal-950"
      >
        Get Directions
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
