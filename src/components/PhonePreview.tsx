"use client";

import Image from "next/image";

interface Props {
  image?: string;
}

export default function PhoneFrame({ image = "/hero-collage.png" }: Props) {
  return (
    <div
      className="
      relative
      w-[260px]
      h-[540px]
      rounded-[42px]
      bg-black
      shadow-2xl
      border-[10px]
      border-black
      overflow-hidden
    "
    >
      {/* Dynamic Screen */}
      {image && (
       <Image
        src={image}
        alt="Instagram screen"
        fill
        className="object-cover"
        priority
        />
    )}

      {/* Speaker */}
      <div
        className="
        absolute
        top-2
        left-1/2
        -translate-x-1/2
        w-20
        h-5
        rounded-full
        bg-black
        z-30
      "
      />

      {/* Home Indicator */}
      <div
        className="
        absolute
        bottom-2
        left-1/2
        -translate-x-1/2
        w-32
        h-1.5
        rounded-full
        bg-white
        z-30
      "
      />
    </div>
  );
}