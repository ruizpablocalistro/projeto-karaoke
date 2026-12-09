"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface VideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  videoId: string;
  title: string;
  description?: string;
}

export function VideoModal({
  open,
  onOpenChange,
  videoId,
  title,
  description,
}: VideoModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="photo-surface max-w-5xl border-white/15 bg-[#060606] p-3 sm:p-5">
        <div className="mb-3 pr-10">
          <DialogTitle className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="mt-1 text-xs text-[#E2E2E2]/75 sm:text-sm">
              {description}
            </DialogDescription>
          )}
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_0_60px_rgba(255,196,0,0.16)]">
          {open && (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
