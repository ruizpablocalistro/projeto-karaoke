"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Award,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Loader2,
  Lock,
  LogOut,
  MessageSquareQuote,
  Music2,
  Plus,
  Save,
  Star,
  Trash2,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploadField } from "./ImageUploadField";
import type {
  AccentColor,
  GalleryPhotoItem,
  InstagramPostItem,
  SiteContent,
  SponsorItem,
  TestimonialItem,
} from "@/types/cms";
import { cn } from "@/lib/utils";

type TabId = "sponsors" | "testimonials" | "gallery" | "links";

interface AuthStatus {
  authenticated: boolean;
  storageMode: "vercel-blob" | "local-fallback";
  usingDefaultPassword: boolean;
}

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
}

export function CloudMusicDashboard() {
  const [auth, setAuth] = useState<AuthStatus | null>(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [content, setContent] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("sponsors");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  };

  const loadContent = async () => {
    const res = await fetch("/api/cloudmusic/content", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setContent(data.content);
      setDirty(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      try {
        const res = await fetch("/api/cloudmusic/auth", { cache: "no-store" });
        const data = (await res.json()) as AuthStatus;
        setAuth(data);
        if (data.authenticated) {
          await loadContent();
        }
      } catch {
        setAuth({
          authenticated: false,
          storageMode: "local-fallback",
          usingDefaultPassword: true,
        });
      }
    };
    init();
  }, []);

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => (prev ? updater(prev) : prev));
    setDirty(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/cloudmusic/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Senha inválida.");
      }

      setAuth({
        authenticated: true,
        storageMode: data.storageMode,
        usingDefaultPassword: data.usingDefaultPassword,
      });
      setPassword("");
      await loadContent();
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "Erro ao entrar no CloudMusic."
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/cloudmusic/auth", { method: "DELETE" });
    setAuth((prev) => (prev ? { ...prev, authenticated: false } : null));
    setContent(null);
    setDirty(false);
  };

  const handleSave = async () => {
    if (!content) return;
    setSaving(true);
    try {
      const res = await fetch("/api/cloudmusic/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Não foi possível salvar.");
      }

      setContent(data.content);
      setDirty(false);
      showToast(
        "success",
        "Alterações publicadas com sucesso! O site já está atualizado."
      );
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Erro ao publicar alterações."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (!auth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040404] text-white">
        <div className="flex items-center gap-3 text-sm text-[#E2E2E2]/80">
          <Loader2 className="h-5 w-5 animate-spin text-[#FFC400]" />
          Carregando CloudMusic...
        </div>
      </div>
    );
  }

  // Login Screen
  if (!auth.authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040404] px-4 py-12">
        <div className="fixed right-5 top-5 z-30">
          <ThemeToggle showLabel />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full blur-[140px]"
          style={{ background: "rgba(255,196,0,0.16)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full blur-[140px]"
          style={{ background: "rgba(0,229,255,0.16)" }}
        />

        <div className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <Logo size="md" asLink={false} />

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
              <Music2 className="h-3.5 w-3.5" />
              CloudMusic
            </div>

            <h1 className="font-clash mt-4 text-3xl font-semibold tracking-tight text-white">
              Painel Administrativo
            </h1>
            <p className="font-general mt-2 text-sm text-[#E2E2E2]/75">
              Gerencie patrocinadores, depoimentos, fotos, imagens e links do
              site em tempo real.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="cm-password"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]"
              >
                Senha de Acesso
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <Input
                  id="cm-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha do CloudMusic"
                  className="pl-10 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Mostrar ou ocultar senha"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 hover:text-white cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300"
              >
                {loginError}
              </p>
            )}

            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={loginLoading}
              className="w-full font-sora font-semibold"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Entrando...
                </>
              ) : (
                "Entrar no CloudMusic"
              )}
            </Button>
          </form>

          <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/50">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[#E2E2E2]/70 transition-colors hover:text-[#FFC400]"
            >
              ← Voltar ao site
            </Link>
            <span className="inline-flex items-center gap-1.5">
              {auth.storageMode === "vercel-blob" ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-[#00E5FF]" />
                  Vercel Blob
                </>
              ) : (
                <>
                  <HardDrive className="h-3.5 w-3.5 text-[#FFC400]" />
                  Modo Local
                </>
              )}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Loading
  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <Loader2 className="h-6 w-6 animate-spin text-[#FFC400]" />
      </div>
    );
  }

  const tabs: { id: TabId; label: string; icon: React.ElementType; count?: number }[] = [
    {
      id: "sponsors",
      label: "Patrocinadores",
      icon: Award,
      count: content.sponsors.length,
    },
    {
      id: "testimonials",
      label: "Depoimentos",
      icon: MessageSquareQuote,
      count: content.testimonials.length,
    },
    {
      id: "gallery",
      label: "Galeria & Imagens",
      icon: ImageIcon,
      count: content.gallery.length,
    },
    {
      id: "links",
      label: "Sites, Links & Vídeos",
      icon: Globe,
    },
  ];

  // Helpers to add new items
  const addSponsor = () => {
    const newSponsor: SponsorItem = {
      id: `sponsor-${Date.now()}`,
      name: "Novo Patrocinador",
      logoUrl: "",
      websiteUrl: "",
      accent: "gold",
      active: true,
    };
    updateContent((prev) => ({
      ...prev,
      sponsors: [newSponsor, ...prev.sponsors],
    }));
  };

  const addTestimonial = () => {
    const newItem: TestimonialItem = {
      id: `dep-${Date.now()}`,
      name: "Nome do Participante",
      role: "Participante da Comunidade",
      ageOrContext: "São Paulo",
      rating: 5,
      quote: "Escreva aqui o depoimento emocionante...",
      image: "/images/gallery-1.jpg",
    };
    updateContent((prev) => ({
      ...prev,
      testimonials: [newItem, ...prev.testimonials],
    }));
  };

  const addGalleryPhoto = () => {
    const newPhoto: GalleryPhotoItem = {
      id: `photo-${Date.now()}`,
      src: "/images/gallery-1.jpg",
      alt: "Momento Karaokê da Longevidade",
      caption: "Legenda do momento especial",
      category: "Palco & Emoção",
      aspect: "portrait",
    };
    updateContent((prev) => ({
      ...prev,
      gallery: [newPhoto, ...prev.gallery],
    }));
  };

  const addInstagramPost = () => {
    const newPost: InstagramPostItem = {
      id: `ig-${Date.now()}`,
      image: "/images/gallery-2.jpg",
      caption: "Novo destaque da comunidade Karaokê da Longevidade",
      likes: "1.0 mil",
      tag: "Novidade",
      url: content.socialLinks.instagram,
    };
    updateContent((prev) => ({
      ...prev,
      instagramPosts: [newPost, ...prev.instagramPosts],
    }));
  };

  return (
    <div className="min-h-screen bg-[#040404] text-white pb-28 sm:pb-20">
      {/* Sticky Top Header — 100% Mobile & Desktop Friendly */}
      <header className="cloudmusic-header sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFC400] via-[#FFD700] to-[#00E5FF] text-black shadow-[0_0_24px_rgba(255,196,0,0.35)] sm:h-10 sm:w-10">
                <Music2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-clash text-lg font-semibold tracking-tight text-white sm:text-xl">
                    CloudMusic
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      auth.storageMode === "vercel-blob"
                        ? "border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]"
                        : "border-[#FFC400]/40 bg-[#FFC400]/10 text-[#FFC400]"
                    )}
                  >
                    {auth.storageMode === "vercel-blob" ? (
                      <>
                        <Cloud className="h-3 w-3" />
                        Vercel Blob
                      </>
                    ) : (
                      <>
                        <HardDrive className="h-3 w-3" />
                        Local
                      </>
                    )}
                  </span>
                </div>
                <p className="truncate text-[11px] text-white/50 sm:text-xs">
                  Karaokê da Longevidade • Gestor
                </p>
              </div>
            </div>

            {/* Mobile compact Theme + Logout on top right */}
            <div className="flex items-center gap-1.5 sm:hidden">
              <ThemeToggle />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                aria-label="Sair do CloudMusic"
                className="h-9 w-9 text-white/70 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <div className="hidden sm:block">
              <ThemeToggle showLabel />
            </div>

            <Button asChild variant="outline" size="sm" className="flex-1 sm:flex-none">
              <Link href="/" target="_blank">
                Ver Site
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </Button>

            <Button
              type="button"
              variant="gold"
              size="sm"
              disabled={saving || !dirty}
              onClick={handleSave}
              className="flex-1 font-sora font-semibold sm:min-w-[155px] sm:flex-none"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Publicando...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {dirty ? "Salvar e Publicar" : "Tudo Salvo"}
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="hidden text-white/70 hover:text-white sm:inline-flex"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Toast Notification — Mobile & Desktop safe */}
      {toast && (
        <div
          role="status"
          className={cn(
            "photo-surface fixed inset-x-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5 sm:text-sm",
            toast.type === "success"
              ? "border-[#00E5FF]/45 bg-[#07151A]/95 text-white"
              : "border-red-500/45 bg-[#1B0909]/95 text-red-200"
          )}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00E5FF]" />
          ) : (
            <AlertTriangle className="h-5 w-5 shrink-0 text-red-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Sticky Mobile Floating Save Bar when unsaved changes exist */}
      {dirty && !toast && (
        <div className="fixed inset-x-4 bottom-4 z-40 sm:hidden">
          <Button
            type="button"
            variant="gold"
            size="lg"
            disabled={saving}
            onClick={handleSave}
            className="w-full font-sora font-semibold shadow-[0_12px_36px_rgba(255,196,0,0.45)]"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Publicando...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Salvar e Publicar Alterações
              </>
            )}
          </Button>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Helpful Environment Banner when default password or local preview */}
        {(auth.usingDefaultPassword || auth.storageMode === "local-fallback") && (
          <div className="mb-6 flex flex-col gap-2 rounded-2xl border border-[#FFC400]/30 bg-[#141108] px-5 py-4 text-xs text-[#E2E2E2]/85 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC400]" />
              <div className="space-y-1">
                {auth.storageMode === "local-fallback" && (
                  <p>
                    <strong className="text-[#FFC400]">Modo Local:</strong>{" "}
                    Ative o <strong>Storage → Blob</strong> na Vercel para salvar
                    automaticamente na nuvem em produção.
                  </p>
                )}
                {auth.usingDefaultPassword && (
                  <p>
                    <strong className="text-white">Dica de Segurança:</strong>{" "}
                    Defina a variável{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#00E5FF]">
                      CLOUDMUSIC_PASSWORD
                    </code>{" "}
                    nas configurações da Vercel para usar sua senha personalizada.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs — 2x2 grid on Mobile, horizontal row on Tablet/Desktop */}
        <div
          role="tablist"
          className="mb-8 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#0B0B0B] p-2 sm:flex sm:flex-wrap"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 font-sora text-xs font-semibold transition-all sm:justify-start sm:gap-2 sm:px-4 sm:text-sm cursor-pointer",
                  active
                    ? "bg-gradient-to-r from-[#FFC400] to-[#FFD700] text-black shadow-[0_0_24px_rgba(255,196,0,0.3)]"
                    : "text-[#E2E2E2]/75 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-bold sm:px-2 sm:text-[11px]",
                      active ? "bg-black/20 text-black" : "bg-white/10 text-white/80"
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: PATROCINADORES */}
        {activeTab === "sponsors" && (
          <section className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-sora text-2xl font-bold text-white">
                  Patrocinadores &amp; Parceiros
                </h2>
                <p className="text-sm text-[#E2E2E2]/70">
                  Adicione o nome, suba a logo (PNG/SVG/WEBP) e escolha o brilho
                  da faixa infinita.
                </p>
              </div>
              <Button variant="cyan" onClick={addSponsor}>
                <Plus className="h-4 w-4" />
                Adicionar Patrocinador
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {content.sponsors.map((sponsor, idx) => (
                <div
                  key={sponsor.id}
                  className={cn(
                    "glass-panel rounded-2xl p-5 space-y-4 transition-opacity",
                    !sponsor.active && "opacity-60"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-bold text-[#FFC400]">
                        #{idx + 1}
                      </span>
                      <span className="font-sora text-sm font-semibold text-white">
                        {sponsor.name || "Sem nome"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            sponsors: moveItem(prev.sponsors, idx, idx - 1),
                          }))
                        }
                        disabled={idx === 0}
                        aria-label="Mover para cima"
                        className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            sponsors: moveItem(prev.sponsors, idx, idx + 1),
                          }))
                        }
                        disabled={idx === content.sponsors.length - 1}
                        aria-label="Mover para baixo"
                        className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            sponsors: prev.sponsors.filter(
                              (s) => s.id !== sponsor.id
                            ),
                          }))
                        }
                        aria-label="Remover patrocinador"
                        className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/60 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Nome da Empresa
                      </label>
                      <Input
                        value={sponsor.name}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            sponsors: prev.sponsors.map((s) =>
                              s.id === sponsor.id
                                ? { ...s, name: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="Ex.: Instituto Viver+"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Site do Patrocinador (opcional)
                      </label>
                      <Input
                        value={sponsor.websiteUrl || ""}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            sponsors: prev.sponsors.map((s) =>
                              s.id === sponsor.id
                                ? { ...s, websiteUrl: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="https://empresa.com.br"
                      />
                    </div>
                  </div>

                  <ImageUploadField
                    label="Logo do Patrocinador (PNG transparente ou SVG)"
                    value={sponsor.logoUrl || ""}
                    onChange={(url) =>
                      updateContent((prev) => ({
                        ...prev,
                        sponsors: prev.sponsors.map((s) =>
                          s.id === sponsor.id ? { ...s, logoUrl: url } : s
                        ),
                      }))
                    }
                    folder="sponsors"
                    allowClear
                    containPreview
                    previewClassName="h-20 w-36"
                    placeholder="Deixe vazio para usar o nome/logo padrão ou envie a logo"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-white/60">
                        Cor do brilho:
                      </span>
                      {(
                        [
                          { id: "gold", label: "Ouro", dot: "bg-[#FFC400]" },
                          { id: "cyan", label: "Azul", dot: "bg-[#00E5FF]" },
                          { id: "white", label: "Branco", dot: "bg-white" },
                        ] as { id: AccentColor; label: string; dot: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              sponsors: prev.sponsors.map((s) =>
                                s.id === sponsor.id
                                  ? { ...s, accent: opt.id }
                                  : s
                              ),
                            }))
                          }
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                            sponsor.accent === opt.id
                              ? "border-white/50 bg-white/12 text-white"
                              : "border-white/10 text-white/55 hover:text-white"
                          )}
                        >
                          <span className={cn("h-2 w-2 rounded-full", opt.dot)} />
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#E2E2E2] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sponsor.active}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            sponsors: prev.sponsors.map((s) =>
                              s.id === sponsor.id
                                ? { ...s, active: e.target.checked }
                                : s
                            ),
                          }))
                        }
                        className="h-4 w-4 accent-[#FFC400]"
                      />
                      Visível no site
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 2: DEPOIMENTOS */}
        {activeTab === "testimonials" && (
          <section className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-sora text-2xl font-bold text-white">
                  Depoimentos da Comunidade
                </h2>
                <p className="text-sm text-[#E2E2E2]/70">
                  Cadastre novas histórias reais, fotos de participantes e
                  avaliações em estrelas.
                </p>
              </div>
              <Button variant="cyan" onClick={addTestimonial}>
                <Plus className="h-4 w-4" />
                Novo Depoimento
              </Button>
            </div>

            <div className="space-y-5">
              {content.testimonials.map((item, idx) => (
                <div
                  key={item.id}
                  className="glass-panel rounded-2xl p-6 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-bold text-[#FFC400]">
                        #{idx + 1}
                      </span>
                      <span className="font-sora text-sm font-semibold text-white">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: moveItem(
                              prev.testimonials,
                              idx,
                              idx - 1
                            ),
                          }))
                        }
                        disabled={idx === 0}
                        className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: moveItem(
                              prev.testimonials,
                              idx,
                              idx + 1
                            ),
                          }))
                        }
                        disabled={idx === content.testimonials.length - 1}
                        className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.filter(
                              (t) => t.id !== item.id
                            ),
                          }))
                        }
                        className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/60 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Nome
                      </label>
                      <Input
                        value={item.name}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((t) =>
                              t.id === item.id
                                ? { ...t, name: e.target.value }
                                : t
                            ),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Papel / Relação
                      </label>
                      <Input
                        value={item.role}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((t) =>
                              t.id === item.id
                                ? { ...t, role: e.target.value }
                                : t
                            ),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Idade / Contexto
                      </label>
                      <Input
                        value={item.ageOrContext}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((t) =>
                              t.id === item.id
                                ? { ...t, ageOrContext: e.target.value }
                                : t
                            ),
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                      Comentário / Depoimento
                    </label>
                    <Textarea
                      value={item.quote}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.map((t) =>
                            t.id === item.id
                              ? { ...t, quote: e.target.value }
                              : t
                          ),
                        }))
                      }
                      className="min-h-[96px]"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-center">
                    <ImageUploadField
                      label="Foto do Participante"
                      value={item.image}
                      onChange={(url) =>
                        updateContent((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.map((t) =>
                            t.id === item.id ? { ...t, image: url } : t
                          ),
                        }))
                      }
                      folder="testimonials"
                      previewClassName="h-18 w-18 rounded-full"
                    />

                    <div>
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Avaliação (Estrelas)
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              updateContent((prev) => ({
                                ...prev,
                                testimonials: prev.testimonials.map((t) =>
                                  t.id === item.id ? { ...t, rating: star } : t
                                ),
                              }))
                            }
                            aria-label={`${star} estrelas`}
                            className="p-1 cursor-pointer"
                          >
                            <Star
                              className={cn(
                                "h-6 w-6 transition-transform hover:scale-110",
                                star <= item.rating
                                  ? "fill-[#FFC400] text-[#FFC400]"
                                  : "text-white/25"
                              )}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: GALERIA & IMAGENS */}
        {activeTab === "gallery" && (
          <section className="space-y-10">
            {/* Imagens Principais do Site */}
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <div>
                <h2 className="font-sora text-xl font-bold text-white">
                  Imagens Principais &amp; Identidade
                </h2>
                <p className="text-sm text-[#E2E2E2]/70">
                  Troque a imagem de fundo da Hero, o banner de Experiências ou
                  atualize o arquivo da Logo Oficial (SVG, PNG ou WEBP).
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <ImageUploadField
                  label="Fundo da Hero Section"
                  value={content.media.heroBackground}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      media: { ...prev.media, heroBackground: url },
                    }))
                  }
                  folder="site"
                  previewClassName="h-24 w-36"
                />
                <ImageUploadField
                  label="Banner de Experiências"
                  value={content.media.experienceBanner}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      media: { ...prev.media, experienceBanner: url },
                    }))
                  }
                  folder="site"
                  previewClassName="h-24 w-36"
                />
                <ImageUploadField
                  label="Logo Oficial (Navbar e Footer)"
                  value={content.media.officialLogo}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      media: { ...prev.media, officialLogo: url },
                    }))
                  }
                  folder="brand"
                  containPreview
                  previewClassName="h-24 w-36"
                />
              </div>
            </div>

            {/* Galeria Masonry */}
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-sora text-2xl font-bold text-white">
                    Galeria de Fotos (Masonry)
                  </h2>
                  <p className="text-sm text-[#E2E2E2]/70">
                    Envie novas fotos dos eventos, ajuste legendas e formato de
                    exibição.
                  </p>
                </div>
                <Button variant="cyan" onClick={addGalleryPhoto}>
                  <Plus className="h-4 w-4" />
                  Adicionar Foto
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {content.gallery.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="glass-panel rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="font-sora text-xs font-bold uppercase tracking-wider text-[#FFC400]">
                        Foto #{idx + 1} • {photo.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              gallery: moveItem(prev.gallery, idx, idx - 1),
                            }))
                          }
                          disabled={idx === 0}
                          className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              gallery: moveItem(prev.gallery, idx, idx + 1),
                            }))
                          }
                          disabled={idx === content.gallery.length - 1}
                          className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              gallery: prev.gallery.filter(
                                (p) => p.id !== photo.id
                              ),
                            }))
                          }
                          className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/60 hover:bg-red-500/10 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <ImageUploadField
                      label="Arquivo da Foto"
                      value={photo.src}
                      onChange={(url) =>
                        updateContent((prev) => ({
                          ...prev,
                          gallery: prev.gallery.map((p) =>
                            p.id === photo.id ? { ...p, src: url } : p
                          ),
                        }))
                      }
                      folder="gallery"
                      previewClassName="h-24 w-24"
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                          Categoria
                        </label>
                        <Input
                          value={photo.category}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              gallery: prev.gallery.map((p) =>
                                p.id === photo.id
                                  ? { ...p, category: e.target.value }
                                  : p
                              ),
                            }))
                          }
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                          Formato no Masonry
                        </label>
                        <select
                          value={photo.aspect}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              gallery: prev.gallery.map((p) =>
                                p.id === photo.id
                                  ? {
                                      ...p,
                                      aspect: e.target
                                        .value as GalleryPhotoItem["aspect"],
                                    }
                                  : p
                              ),
                            }))
                          }
                          className="flex h-12 w-full rounded-xl border border-white/12 bg-[#080808] px-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
                        >
                          <option value="portrait">Vertical (3:4)</option>
                          <option value="landscape">Horizontal (16:10)</option>
                          <option value="square">Quadrada (1:1)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Legenda
                      </label>
                      <Input
                        value={photo.caption}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            gallery: prev.gallery.map((p) =>
                              p.id === photo.id
                                ? {
                                    ...p,
                                    caption: e.target.value,
                                    alt: e.target.value,
                                  }
                                : p
                            ),
                          }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Destaques do Instagram */}
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-sora text-2xl font-bold text-white">
                    Cards da Seção Instagram
                  </h2>
                  <p className="text-sm text-[#E2E2E2]/70">
                    Gerencie as fotos e legendas exibidas na vitrine do
                    Instagram.
                  </p>
                </div>
                <Button variant="outline" onClick={addInstagramPost}>
                  <Plus className="h-4 w-4" />
                  Adicionar Card Instagram
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {content.instagramPosts.map((post, idx) => (
                  <div
                    key={post.id}
                    className="glass-panel rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="font-sora text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                        Post #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            instagramPosts: prev.instagramPosts.filter(
                              (p) => p.id !== post.id
                            ),
                          }))
                        }
                        className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/60 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <ImageUploadField
                      label="Foto do Post"
                      value={post.image}
                      onChange={(url) =>
                        updateContent((prev) => ({
                          ...prev,
                          instagramPosts: prev.instagramPosts.map((p) =>
                            p.id === post.id ? { ...p, image: url } : p
                          ),
                        }))
                      }
                      folder="instagram"
                      previewClassName="h-20 w-20"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                          Tag
                        </label>
                        <Input
                          value={post.tag}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              instagramPosts: prev.instagramPosts.map((p) =>
                                p.id === post.id
                                  ? { ...p, tag: e.target.value }
                                  : p
                              ),
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                          Curtidas
                        </label>
                        <Input
                          value={post.likes}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              instagramPosts: prev.instagramPosts.map((p) =>
                                p.id === post.id
                                  ? { ...p, likes: e.target.value }
                                  : p
                              ),
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                        Legenda
                      </label>
                      <Input
                        value={post.caption}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            instagramPosts: prev.instagramPosts.map((p) =>
                              p.id === post.id
                                ? { ...p, caption: e.target.value }
                                : p
                            ),
                          }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: SITES, LINKS & VÍDEOS */}
        {activeTab === "links" && (
          <section className="space-y-8">
            {/* Redes Sociais, Sites e Contatos */}
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <div>
                <h2 className="font-sora text-xl font-bold text-white">
                  Sites, Redes Sociais, WhatsApp e Contatos
                </h2>
                <p className="text-sm text-[#E2E2E2]/70">
                  Qualquer alteração aqui atualiza automaticamente o botão
                  flutuante do WhatsApp, seção Instagram, Contato e Rodapé.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Site Oficial (URL)
                  </label>
                  <Input
                    value={content.socialLinks.websiteUrl}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          websiteUrl: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    E-mail Oficial
                  </label>
                  <Input
                    value={content.socialLinks.email}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          email: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    WhatsApp (somente números com DDI 55)
                  </label>
                  <Input
                    value={content.socialLinks.whatsappNumber}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          whatsappNumber: e.target.value,
                        },
                      }))
                    }
                    placeholder="5511998422026"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Telefone Exibido no Site
                  </label>
                  <Input
                    value={content.socialLinks.phoneDisplay}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          phoneDisplay: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Mensagem Padrão do Botão WhatsApp
                  </label>
                  <Input
                    value={content.socialLinks.whatsappMessage}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          whatsappMessage: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Link do Instagram
                  </label>
                  <Input
                    value={content.socialLinks.instagram}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          instagram: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    @ Usuário Instagram
                  </label>
                  <Input
                    value={content.socialLinks.instagramHandle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          instagramHandle: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Link do Facebook
                  </label>
                  <Input
                    value={content.socialLinks.facebook}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          facebook: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Nome/Página Facebook
                  </label>
                  <Input
                    value={content.socialLinks.facebookHandle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          facebookHandle: e.target.value,
                        },
                      }))
                    }
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]/80">
                    Localização / Abrangência
                  </label>
                  <Input
                    value={content.socialLinks.location}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          location: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* Vídeos do YouTube */}
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <div>
                <h2 className="font-sora text-xl font-bold text-white">
                  Vídeos Oficiais (YouTube)
                </h2>
                <p className="text-sm text-[#E2E2E2]/70">
                  Cole qualquer link do YouTube — o player e a capa atualizam
                  automaticamente.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-4 rounded-xl border border-white/10 bg-black/50 p-5">
                  <h3 className="font-sora text-sm font-bold uppercase tracking-wider text-[#FFC400]">
                    Trailer Oficial
                  </h3>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#E2E2E2]/80">
                      Link do YouTube
                    </label>
                    <Input
                      value={content.videos.trailer.url}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          videos: {
                            ...prev.videos,
                            trailer: {
                              ...prev.videos.trailer,
                              url: e.target.value,
                            },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#E2E2E2]/80">
                      Título
                    </label>
                    <Input
                      value={content.videos.trailer.title}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          videos: {
                            ...prev.videos,
                            trailer: {
                              ...prev.videos.trailer,
                              title: e.target.value,
                            },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#E2E2E2]/80">
                      Descrição
                    </label>
                    <Textarea
                      value={content.videos.trailer.description}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          videos: {
                            ...prev.videos,
                            trailer: {
                              ...prev.videos.trailer,
                              description: e.target.value,
                            },
                          },
                        }))
                      }
                      className="min-h-[84px]"
                    />
                  </div>
                </div>

                <div className="space-y-4 rounded-xl border border-white/10 bg-black/50 p-5">
                  <h3 className="font-sora text-sm font-bold uppercase tracking-wider text-[#00E5FF]">
                    Filme Completo
                  </h3>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#E2E2E2]/80">
                      Link do YouTube
                    </label>
                    <Input
                      value={content.videos.fullFilm.url}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          videos: {
                            ...prev.videos,
                            fullFilm: {
                              ...prev.videos.fullFilm,
                              url: e.target.value,
                            },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#E2E2E2]/80">
                      Título
                    </label>
                    <Input
                      value={content.videos.fullFilm.title}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          videos: {
                            ...prev.videos,
                            fullFilm: {
                              ...prev.videos.fullFilm,
                              title: e.target.value,
                            },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#E2E2E2]/80">
                      Descrição
                    </label>
                    <Textarea
                      value={content.videos.fullFilm.description}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          videos: {
                            ...prev.videos,
                            fullFilm: {
                              ...prev.videos.fullFilm,
                              description: e.target.value,
                            },
                          },
                        }))
                      }
                      className="min-h-[84px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
