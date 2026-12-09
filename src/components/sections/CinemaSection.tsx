"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Film, Play } from "lucide-react";
import { VIDEOS } from "@/data/site-data";
import { extractYouTubeId, type VideosData } from "@/types/cms";
import { YouTubeIcon } from "@/components/brand/SocialIcons";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import { ScrollLinearPath } from "@/components/motion/ScrollLinearPath";
import {
  DynamicUnderline,
  WordReveal,
} from "@/components/motion/KineticTypography";
import { cn } from "@/lib/utils";

type VideoKey = "trailer" | "fullFilm";

interface CinemaSectionProps {
  videos?: VideosData;
}

export function CinemaSection({ videos }: CinemaSectionProps) {
  const [activeTab, setActiveTab] = useState<VideoKey>("trailer");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const sourceVideos: VideosData = videos || VIDEOS;
  const currentVideo = sourceVideos[activeTab];
  const currentVideoId = extractYouTubeId(currentVideo.url);
  const isPlaying = playingId === currentVideoId;

  const handleSwitch = (tab: VideoKey) => {
    setActiveTab(tab);
    setPlayingId(null);
  };

  return (
    <ScaleSection
      id="cinema"
      glowColor="dual"
      className="border-y border-white/[0.07] bg-[#080808] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <BlurFocusReveal className="mx-auto max-w-4xl text-center">
          <div className="font-sora inline-flex items-center gap-2 rounded-full border border-[#FFC400]/35 bg-[#FFC400]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#FFC400]">
            <Film className="h-3.5 w-3.5" />
            Cinema &amp; Audiovisual
          </div>
          <h2 className="type-section-title mt-6 text-white">
            <WordReveal text="Sinta a emoção no" />{" "}
            <DynamicUnderline color="cyan" delay={0.35}>
              <span className="text-[#FFC400]">Trailer e Filme Completo</span>
            </DynamicUnderline>
          </h2>
          <p className="type-body-lg mx-auto mt-6 max-w-2xl text-[#E2E2E2]/80">
            Assista às imagens reais que capturam o brilho no olhar, a potência
            da música e a conexão genuína entre gerações.
          </p>
        </BlurFocusReveal>

        {/* Tab Switcher */}
        <BlurFocusReveal delay={0.1} className="mt-8 flex justify-center sm:mt-10">
          <div
            role="tablist"
            aria-label="Selecionar vídeo para assistir"
            className="inline-flex w-full max-w-md justify-center rounded-full border border-white/12 bg-[#111111]/90 p-1 backdrop-blur-xl sm:w-auto sm:max-w-none sm:p-1.5"
          >
            {(["trailer", "fullFilm"] as const).map((key) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSwitch(key)}
                  className={cn(
                    "relative flex-1 rounded-full px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all sm:flex-none sm:px-7 sm:text-sm sm:tracking-[0.16em] cursor-pointer",
                    active ? "text-black" : "text-[#E2E2E2]/75 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="cinemaTabPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFC400] to-[#FFD700] shadow-[0_0_24px_rgba(255,196,0,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
                    <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
                    <span className="truncate">
                      {key === "trailer" ? "Trailer Oficial" : "Filme Completo"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </BlurFocusReveal>

        {/* Cinematic Framed Main Stage Player */}
        <BlurFocusReveal delay={0.16} className="mt-10">
          <div className="relative mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-[#FFC400]/45 via-white/10 to-[#00E5FF]/45 p-[1.5px] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9),0_0_60px_-15px_rgba(0,229,255,0.22)]">
            <div className="overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#050505]">
              {/* Top cinema status bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B0B0B] px-5 py-3.5 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-[#FFC400] shadow-[0_0_10px_#FFC400]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFC400]">
                    {currentVideo.badge}
                  </span>
                  <span className="hidden text-xs text-white/40 sm:inline">
                    • {currentVideo.duration}
                  </span>
                </div>

                <a
                  href={currentVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#00E5FF] transition-colors hover:text-white"
                >
                  <YouTubeIcon size={20} />
                  Abrir no YouTube
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* 16:9 Theater Canvas (Lite Facade -> Instant YouTube Embed on Play) */}
              <div className="photo-surface relative aspect-video w-full bg-black">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1&rel=0&modestbranding=1`}
                    title={currentVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(currentVideoId)}
                    aria-label={`Reproduzir ${currentVideo.title}`}
                    className="group relative block h-full w-full overflow-hidden text-left cursor-pointer"
                  >
                    <Image
                      src={`https://i.ytimg.com/vi/${currentVideoId}/hqdefault.jpg`}
                      alt={currentVideo.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30 transition-opacity duration-300 group-hover:via-black/20" />

                    {/* Center Glowing Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#FFC400]/70 bg-black/70 text-[#FFC400] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FFC400] group-hover:text-black shadow-[0_0_50px_rgba(255,196,0,0.45)] sm:h-24 sm:w-24">
                        <span
                          aria-hidden="true"
                          className="absolute -inset-3 rounded-full border border-[#00E5FF]/45 opacity-60 transition-transform duration-500 group-hover:scale-125 group-hover:opacity-0"
                        />
                        <Play className="ml-1 h-8 w-8 fill-current sm:h-10 sm:w-10" />
                      </span>
                    </div>

                    {/* Bottom overlay info */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                      <p className="font-sora text-lg font-bold text-white sm:text-2xl">
                        {currentVideo.title}
                      </p>
                      <p className="font-general mt-1.5 max-w-2xl text-sm leading-[1.6] text-[#E2E2E2]/85 sm:text-base">
                        {currentVideo.description}
                      </p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </BlurFocusReveal>

        {/* Dual Quick-Access Cards below Main Theater */}
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
          {(["trailer", "fullFilm"] as const).map((key) => {
            const video = sourceVideos[key];
            const videoId = extractYouTubeId(video.url);
            const isSelected = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setActiveTab(key);
                  setPlayingId(videoId);
                }}
                className={cn(
                  "group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer",
                  isSelected
                    ? "border-[#FFC400]/55 bg-[#12100A] shadow-[0_0_32px_rgba(255,196,0,0.16)]"
                    : "border-white/10 bg-[#0D0D0D]/80 hover:border-[#00E5FF]/45 hover:bg-[#0A1114]"
                )}
              >
                <div className="photo-surface relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-20 sm:w-32">
                  <Image
                    src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                    alt={video.title}
                    fill
                    sizes="128px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFC400] text-black shadow-lg">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#00E5FF]">
                      {video.badge}
                    </span>
                  </div>
                  <p className="font-sora mt-1 truncate text-sm font-bold text-white sm:text-base">
                    {video.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E2E2E2]/65">
                    Clique para assistir agora
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-14">
          <ScrollLinearPath variant="straight" />
        </div>
      </div>
    </ScaleSection>
  );
}
