"use client";

import Image from "next/image";
import { useState } from "react";
import { blurDataURL } from "@/lib/site";

type RemotePhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
};

export function RemotePhoto({
  src,
  alt,
  sizes,
  className,
  priority,
  loading,
}: RemotePhotoProps) {
  const [source, setSource] = useState(src);

  return (
    <Image
      src={source}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : loading}
      placeholder="blur"
      blurDataURL={blurDataURL}
      onError={() => setSource("/photos/fallback.svg")}
      className={className}
    />
  );
}
