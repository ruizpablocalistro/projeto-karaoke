"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/data/site-data";
import type { SocialLinksData } from "@/types/cms";
import { FacebookIcon, InstagramIcon } from "@/components/brand/SocialIcons";
import { formatBrazilianPhone } from "@/lib/utils";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  DynamicUnderline,
  WordReveal,
} from "@/components/motion/KineticTypography";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

interface ContactSectionProps {
  socialLinks?: SocialLinksData;
}

export function ContactSection({ socialLinks }: ContactSectionProps) {
  const links = socialLinks || SOCIAL_LINKS;
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Por favor, informe seu nome completo.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Informe um endereço de e-mail válido.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      nextErrors.phone = "Informe um telefone com DDD (mínimo 10 dígitos).";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        "Conte um pouco mais sobre o seu evento ou interesse (mín. 10 caracteres).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Não foi possível enviar sua mensagem.");
      }

      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Erro inesperado ao enviar. Tente novamente."
      );
    }
  };

  return (
    <ScaleSection
      id="contato"
      glowColor="gold"
      className="border-t border-white/[0.07] bg-[#080808] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Info Column */}
          <BlurFocusReveal className="lg:col-span-5">
            <span className="font-sora inline-flex items-center gap-2 rounded-full border border-[#FFC400]/30 bg-[#FFC400]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#FFC400]">
              Vamos Conversar
            </span>

            <h2 className="type-section-title mt-5 text-white">
              <WordReveal text="Traga essa energia para o" />{" "}
              <DynamicUnderline color="gold" delay={0.3}>
                <span className="text-[#FFC400]">seu próximo palco</span>
              </DynamicUnderline>
            </h2>

            <p className="type-body-lg mt-6 text-[#E2E2E2]/80">
              Seja para um evento corporativo, ação social, parceria de marca,
              oficina educacional ou patrocínio — nossa equipe responde rápido e
              desenha um formato sob medida.
            </p>

            <div className="mt-9 space-y-4">
              <a
                href={`mailto:${links.email}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111]/85 p-4 transition-all hover:border-[#FFC400]/45"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFC400]/12 text-[#FFC400]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    E-mail Oficial
                  </p>
                  <p className="break-all text-sm font-semibold text-white">
                    {links.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111]/85 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00E5FF]/12 text-[#00E5FF]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    Atendimento &amp; Parcerias
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {links.phoneDisplay}
                  </p>
                </div>
              </div>

              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111]/85 p-4 transition-all hover:border-[#00E5FF]/45"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                  <InstagramIcon size={24} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    Instagram Oficial
                  </p>
                  <p className="text-sm font-semibold text-[#00E5FF]">
                    {links.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111]/85 p-4 transition-all hover:border-[#FFC400]/45"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                  <FacebookIcon size={24} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    Facebook Oficial
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {links.facebookHandle}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111]/85 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFC400]/12 text-[#FFC400]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    Abrangência
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {links.location}
                  </p>
                </div>
              </div>
            </div>
          </BlurFocusReveal>

          {/* Right Form Column */}
          <BlurFocusReveal delay={0.12} className="lg:col-span-7">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:rounded-[2rem] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FFC400] via-[#FFD700] to-[#00E5FF]"
              />

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-12 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/15 text-[#00E5FF] shadow-[0_0_45px_rgba(0,229,255,0.35)]">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="font-sora mt-6 text-2xl font-bold text-white sm:text-3xl">
                      Mensagem recebida com sucesso!
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E2E2E2]/80 sm:text-base">
                      Obrigado por entrar em contato com o Karaokê da
                      Longevidade. Nossa equipe retornará em breve para
                      construirmos essa experiência juntos.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      className="mt-8"
                      onClick={() => setStatus("idle")}
                    >
                      Enviar nova mensagem
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-sora text-2xl font-bold text-white">
                        Envie sua mensagem
                      </h3>
                      <p className="font-general mt-1 text-base text-[#E2E2E2]/70">
                        Preencha os campos abaixo e receba um retorno
                        personalizado.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]"
                      >
                        Nome Completo *
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Como podemos chamar você?"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name)
                            setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "error-name" : undefined
                        }
                      />
                      {errors.name && (
                        <p
                          id="error-name"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#FFC400]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]"
                        >
                          E-mail *
                        </label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="voce@empresa.com.br"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            if (errors.email)
                              setErrors((prev) => ({
                                ...prev,
                                email: undefined,
                              }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "error-email" : undefined
                          }
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#FFC400]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]"
                        >
                          Telefone / WhatsApp *
                        </label>
                        <Input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(11) 99999-9999"
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({
                              ...prev,
                              phone: formatBrazilianPhone(e.target.value),
                            }));
                            if (errors.phone)
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "error-phone" : undefined
                          }
                        />
                        {errors.phone && (
                          <p
                            id="error-phone"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#FFC400]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E2E2E2]"
                      >
                        Mensagem *
                      </label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        placeholder="Conte sobre seu evento, empresa, instituição ou ideia de parceria..."
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }));
                          if (errors.message)
                            setErrors((prev) => ({
                              ...prev,
                              message: undefined,
                            }));
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "error-message" : undefined
                        }
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#FFC400]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {status === "error" && serverError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-200"
                      >
                        {serverError}
                      </div>
                    )}

                    <div className="pt-2">
                      <MagneticButton className="w-full sm:w-auto">
                        <Button
                          type="submit"
                          variant="gold"
                          size="lg"
                          disabled={status === "submitting"}
                          className="w-full min-w-[230px] sm:w-auto"
                        >
                          {status === "submitting" ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Enviando mensagem...
                            </>
                          ) : (
                            <>
                              Enviar Mensagem
                              <Send className="h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </BlurFocusReveal>
        </div>
      </div>
    </ScaleSection>
  );
}
