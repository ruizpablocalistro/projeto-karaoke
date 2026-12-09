"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SocialIconProps {
  size?: number;
  className?: string;
}

export function InstagramIcon({ size = 22, className }: SocialIconProps) {
  return (
    <Image
      src="/images/icon-instagram.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={cn(
        "inline-block shrink-0 rounded-[22%] object-contain",
        className
      )}
    />
  );
}

export function FacebookIcon({ size = 22, className }: SocialIconProps) {
  return (
    <Image
      src="/images/icon-facebook.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={cn(
        "inline-block shrink-0 rounded-[20%] object-contain",
        className
      )}
    />
  );
}

export function YouTubeIcon({ size = 24, className }: SocialIconProps) {
  const height = Math.round(size * (106 / 152));
  return (
    <Image
      src="/images/icon-youtube.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={height}
      className={cn(
        "inline-block shrink-0 rounded-[22%] object-contain",
        className
      )}
    />
  );
}
