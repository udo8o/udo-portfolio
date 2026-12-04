import Image from "next/image";

interface ResponsiveImageProps {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  priority?: boolean;
  sourceSet?: string;
}

export function ResponsiveImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  sourceSet,
}: ResponsiveImageProps) {
  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={75}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      priority={Boolean(priority && !sourceSet)}
      className={className}
    />
  );

  if (!sourceSet) return image;

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={sourceSet}
        sizes={sizes}
      />
      {image}
    </picture>
  );
}
