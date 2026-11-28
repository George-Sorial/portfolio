import Image from "next/image";
import type { Media as MediaType } from "@/content/projects";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/**
 * 16:10 media frame. Greyscale by default, colour on hover of the nearest
 * `.group` (or the media itself). Width/height are always explicit, so the
 * frame reserves its space and nothing shifts while loading.
 */
export function Media({
  media,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  mono = true,
}: {
  media: MediaType;
  className?: string;
  priority?: boolean;
  sizes?: string;
  mono?: boolean;
}) {
  const frame = cn("relative aspect-[16/10] w-full overflow-hidden bg-navy-900", className);
  const fill = cn("h-full w-full object-cover", mono && "media-mono");

  if (media.type === "video") {
    return (
      <div className={frame}>
        <video
          className={fill}
          src={asset(media.src)}
          poster={asset(media.poster)}
          width={media.width}
          height={media.height}
          aria-label={media.alt}
          muted
          loop
          playsInline
          controls
          preload="none"
        />
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={asset(media.src)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
        priority={priority}
        className={fill}
      />
    </div>
  );
}
