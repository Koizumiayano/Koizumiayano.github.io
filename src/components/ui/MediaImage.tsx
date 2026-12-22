import type { ComponentPropsWithoutRef } from "react";

type MediaImageProps = Omit<
  ComponentPropsWithoutRef<"img">,
  "src" | "alt"
> & {
  src: string;
  alt: string;
};

export function MediaImage({
  src,
  alt,
  loading = "lazy",
  className = "",
  ...props
}: MediaImageProps) {
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      loading={loading}
      className={`
        w-full rounded-card object-cover
        ${className}
      `}
    />
  );
}