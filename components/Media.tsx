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
  natural = false,
}: {
  media: MediaType;
  className?: string;
  priority?: boolean;
  sizes?: string;
  mono?: boolean;
  /** Show at the file's own aspect ratio instead of the 16:10 crop (case-study hero). */
  natural?: boolean;
}) {
  const contain = media.type === "image" && media.fit === "contain";
  const frame = cn(
    "relative mx-auto w-full overflow-hidden bg-navy-900",
    !natural && "aspect-[16/10]",
    className,
  );
  // Natural mode never upscales past 2x, so small source files stay reasonably sharp.
  const frameStyle = natural
    ? { aspectRatio: `${media.width} / ${media.height}`, maxWidth: media.width * 2 }
    : undefined;
  const fill = cn("h-full w-full", contain && !natural ? "object-contain" : "object-cover", mono && "media-mono");

  // In natural mode a navy bar spans the page so a size-capped image sits centred, not stranded left.
  const wrap = (el: React.ReactElement) => (natural ? <div className="bg-navy-900">{el}</div> : el);

  if (media.type === "video") {
    return wrap(
      <div className={frame} style={frameStyle}>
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

  return wrap(
    <div className={frame} style={frameStyle}>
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
