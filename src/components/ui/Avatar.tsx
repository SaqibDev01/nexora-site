import type { Author } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Initials-based avatar with the author's brand colour. */
export default function Avatar({
  author,
  size = 40,
  className,
}: {
  author: Pick<Author, "initials" | "name" | "color">;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-paper",
        className
      )}
      style={{
        width: size,
        height: size,
        backgroundColor: author.color,
        fontSize: size * 0.4,
      }}
      aria-hidden
      title={author.name}
    >
      {author.initials}
    </span>
  );
}
