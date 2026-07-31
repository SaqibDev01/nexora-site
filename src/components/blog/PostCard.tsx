import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { Post } from "@/lib/types";
import { cn, formatDate, pexels, displayAuthor } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";

/**
 * The workhorse article card. `size` controls the layout:
 *  - "default" : image on top, used in grids
 *  - "large"   : bigger type + excerpt, used for lead stories
 *  - "row"     : horizontal (image left, text right), used in lists
 *  - "minimal" : no image, compact, used in sidebars / popular lists
 */
export default function PostCard({
  post,
  size = "default",
  priority = false,
}: {
  post: Post;
  size?: "default" | "large" | "row" | "minimal";
  priority?: boolean;
}) {
  const href = `/blog/${post.slug}`;
  const cat = post.categoryInfo;

  if (size === "minimal") {
    return (
      <Link href={href} className="group flex gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
          <Image
            src={pexels(post.coverImage, 200)}
            alt={post.coverAlt}
            fill
            sizes="64px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="min-w-0">
          <p className="eyebrow mb-1" style={{ color: cat?.color }}>
            {cat?.name}
          </p>
          <h4 className="font-display text-[15px] font-medium leading-snug text-ink transition-colors group-hover:text-clay">
            {post.title}
          </h4>
        </div>
      </Link>
    );
  }

  if (size === "row") {
    // The side-by-side layout only works when the card has room. In the
    // "Editor's picks" grid the lg band (1024–1279px) squeezes this card into
    // a ~390px column, which would leave ~130px for the text — so it goes back
    // to stacked there and only splits again at xl.
    return (
      <Link
        href={href}
        className="group grid grid-cols-1 gap-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-1 xl:grid-cols-[220px_minmax(0,1fr)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:aspect-[4/3] lg:aspect-[16/10] xl:aspect-[4/3]">
          <Image
            src={pexels(post.coverImage, 600)}
            alt={post.coverAlt}
            fill
            sizes="(min-width: 1280px) 220px, (min-width: 1024px) 34vw, (min-width: 640px) 200px, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center">
          <p className="eyebrow mb-2" style={{ color: cat?.color }}>
            {cat?.name}
          </p>
          <h3 className="font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-clay xs:text-xl sm:text-2xl">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-soft">
            {post.excerpt}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-faint">
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 shrink-0" /> {post.readingTime} min
            </span>
          </div>
        </div>
      </Link>
    );
  }

  const large = size === "large";

  return (
    <Link href={href} className="group block">
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl",
          large ? "aspect-[16/10]" : "aspect-[4/3]"
        )}
      >
        <Image
          src={pexels(post.coverImage, large ? 1400 : 800)}
          alt={post.coverAlt}
          fill
          priority={priority}
          sizes={
            large
              ? "(min-width: 1280px) 700px, (min-width: 1024px) 60vw, 100vw"
              : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] sm:left-4 sm:top-4">
          <span
            className="inline-block truncate rounded-full bg-paper/90 px-3 py-1 text-xs font-medium tracking-wide text-ink backdrop-blur-sm"
            style={{ color: cat?.color }}
          >
            {cat?.name}
          </span>
        </div>
      </div>

      <div className={cn("pt-4 sm:pt-5", large && "sm:pt-6")}>
        <h3
          className={cn(
            "font-display font-semibold leading-tight text-ink transition-colors group-hover:text-clay text-balance",
            large ? "text-2xl xs:text-3xl sm:text-4xl" : "text-lg xs:text-xl"
          )}
        >
          {post.title}
        </h3>
        <p
          className={cn(
            "mt-3 text-ink-soft text-pretty",
            large
              ? "text-base leading-relaxed sm:text-lg"
              : "line-clamp-2 text-[15px] leading-relaxed"
          )}
        >
          {post.excerpt}
        </p>
        {/* Wraps rather than overflowing when the author name is long. */}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink-faint">
          <span className="flex min-w-0 items-center gap-2">
            <Avatar author={displayAuthor(post)} size={28} />
            <span className="truncate text-ink/80">{displayAuthor(post).name}</span>
          </span>
          <span className="h-1 w-1 shrink-0 rounded-full bg-line" />
          <span className="whitespace-nowrap">{formatDate(post.publishedAt)}</span>
          <span className="hidden items-center gap-1 whitespace-nowrap sm:flex">
            <span className="h-1 w-1 rounded-full bg-line" />
            <Clock className="h-3 w-3" /> {post.readingTime} min
          </span>
        </div>
      </div>
    </Link>
  );
}
