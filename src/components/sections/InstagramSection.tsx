"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Heart } from "lucide-react";
import { INSTAGRAM_POSTS, SOCIAL_LINKS } from "@/data/site-data";
import type { InstagramPostItem, SocialLinksData } from "@/types/cms";
import { FacebookIcon, InstagramIcon } from "@/components/brand/SocialIcons";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  HighlightSweep,
  WordReveal,
} from "@/components/motion/KineticTypography";

interface InstagramSectionProps {
  posts?: InstagramPostItem[];
  socialLinks?: SocialLinksData;
}

export function InstagramSection({
  posts = INSTAGRAM_POSTS,
  socialLinks,
}: InstagramSectionProps) {
  const links = socialLinks || SOCIAL_LINKS;
  const feedPosts = posts.length > 0 ? posts : INSTAGRAM_POSTS;
  return (
    <ScaleSection
      id="instagram"
      glowColor="dual"
      className="bg-[#000000] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] p-5 sm:rounded-[2.25rem] sm:p-10 lg:p-12">
          {/* Ambient Instagram Neon Backglow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-[120px]"
            style={{ background: "rgba(0, 229, 255, 0.16)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full blur-[120px]"
            style={{ background: "rgba(255, 196, 0, 0.16)" }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <BlurFocusReveal className="max-w-2xl">
              <div className="font-sora inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#00E5FF]">
                <InstagramIcon size={18} />
                {links.instagramHandle}
              </div>
              <h2 className="type-section-title mt-5 text-white">
                <WordReveal text="Acompanhe os bastidores e" />{" "}
                <HighlightSweep accent="cyan" delay={0.3}>
                  <span className="text-[#FFC400]">próximas edições</span>
                </HighlightSweep>
              </h2>
              <p className="type-body-lg mt-4 text-[#E2E2E2]/80">
                Reels emocionantes, agenda oficial, depoimentos ao vivo e a
                alegria contagiante da nossa comunidade direto no Instagram.
              </p>
            </BlurFocusReveal>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticButton className="w-full sm:w-auto">
                <Button asChild variant="gold" size="lg" className="w-full shrink-0 sm:w-auto">
                  <a
                    href={links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon size={20} />
                    Seguir {links.instagramHandle}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <Button asChild variant="outline" size="lg" className="w-full shrink-0 px-5 sm:w-auto">
                  <a
                    href={links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon size={20} />
                    Facebook
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </MagneticButton>
            </div>
          </div>

          {/* Visual Feed Grid */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {feedPosts.map((post, idx) => (
              <BlurFocusReveal key={post.id} delay={idx * 0.06}>
                <a
                  href={post.url || links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="photo-surface group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#00E5FF]/55 hover:shadow-[0_20px_50px_-20px_rgba(0,229,255,0.3)]"
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-black/15" />

                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                    <span className="rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFC400] backdrop-blur-md">
                      {post.tag}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/65 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                      <InstagramIcon size={18} />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="line-clamp-2 text-xs font-medium leading-relaxed text-white sm:text-sm">
                      {post.caption}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#E2E2E2]/75">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#FFC400]">
                        <Heart className="h-3.5 w-3.5 fill-current" />
                        {post.likes}
                      </span>
                      <span className="text-[#00E5FF]">Ver no Instagram →</span>
                    </div>
                  </div>
                </a>
              </BlurFocusReveal>
            ))}
          </div>
        </div>
      </div>
    </ScaleSection>
  );
}
