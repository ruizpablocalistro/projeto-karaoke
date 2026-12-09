"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ImageUploadFieldProps {
  label: string;
  value?: string;
  onChange: (url: string) => void;
  folder: string;
  placeholder?: string;
  allowClear?: boolean;
  previewClassName?: string;
  containPreview?: boolean;
}

export function ImageUploadField({
  label,
  value = "",
  onChange,
  folder,
  placeholder = "Cole uma URL ou envie um arquivo...",
  allowClear = false,
  previewClassName = "h-24 w-24",
  containPreview = false,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/cloudmusic/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erro ao enviar imagem.");
      }

      onChange(data.url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Falha no upload da imagem."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
        {label}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Preview Box */}
        <div
          className={cn(
            "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-[#050505]",
            previewClassName
          )}
        >
          {value ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={value}
              alt={label}
              className={cn(
                "h-full w-full",
                containPreview ? "object-contain p-2" : "object-cover"
              )}
            />
          ) : (
            <ImagePlus className="h-6 w-6 text-white/30" />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml,image/avif"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#FFC400]/45 bg-[#FFC400]/12 px-3.5 py-2 text-xs font-semibold text-[#FFC400] transition-all hover:bg-[#FFC400]/22 disabled:opacity-50 cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" />
                  Enviar Imagem
                </>
              )}
            </button>

            {allowClear && value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:border-red-400/50 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remover
              </button>
            )}
          </div>

          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="h-9 text-xs"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
