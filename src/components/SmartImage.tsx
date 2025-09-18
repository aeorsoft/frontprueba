"use client";
import Image, { ImageProps } from "next/image";
import { useState } from "react";

type Props = Omit<ImageProps, "src"> & {
  src?: string;            // string o undefined
  fallbackSrc?: string;    // opcional
};

export default function SmartImage({
  src,
  fallbackSrc = "/placeholder.jpg",
  ...rest
}: Props) {
  const [err, setErr] = useState(false);
  const finalSrc = !src || err ? fallbackSrc : src;
  return <Image {...rest} src={finalSrc} onError={() => setErr(true)} />;
}
