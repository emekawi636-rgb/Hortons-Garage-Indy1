import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({ rating, className, size = 15 }: { rating: number; className?: string; size?: number }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-white/10 text-white/15"}
          aria-hidden
        />
      ))}
    </div>
  );
}
