import { Star } from "lucide-react";
import { reviews } from "./site-data";

export function Reviews() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map((r) => (
        <figure key={r.name} className="flex flex-col rounded-sm border border-border bg-card p-6">
          <div className="flex gap-1 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-card-foreground">“{r.text}”</blockquote>
          <figcaption className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-brand-blue">
            {r.name} · Google review
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
