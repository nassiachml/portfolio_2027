import { asset, type ResponsiveImage } from "@/lib/assets";

interface Props {
  image: ResponsiveImage;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Image responsive pour l'export statique (next/image exige un serveur pour redimensionner). */
export default function Picture({ image, alt, sizes, className, priority }: Props) {
  const largest = image.sources[image.sources.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(largest.src)}
      srcSet={image.sources.map((s) => `${asset(s.src)} ${s.width}w`).join(", ")}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
