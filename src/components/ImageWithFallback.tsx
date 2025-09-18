"use client";
import { useState } from "react";

export default function ImageWithFallback({
  src,
  alt,
  className,
  fallback = "/placeholder.jpg",
}: {
  src?: string;
  alt: string;
  className?: string;
  fallback?: string;
}) {
  const [err, setErr] = useState(false);
  const url = !src || err ? fallback : src;
  return (
    <img
      src={url}
      alt={alt}
      className={className}
      onError={() => setErr(true)}
      loading="lazy"
    />
  );
}
