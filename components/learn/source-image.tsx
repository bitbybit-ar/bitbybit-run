"use client";

import Image from "next/image";

export function SourceImage({ src }: { src: string }) {
  // The category illustration behind the image also covers offline/error states.
  return (
    <Image
      src={src}
      alt=""
      width={480}
      height={260}
      unoptimized
      onError={(event) => {
        event.currentTarget.hidden = true;
      }}
    />
  );
}
