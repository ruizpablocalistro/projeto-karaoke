import type { Metadata } from "next";
import { CloudMusicDashboard } from "@/components/cloudmusic/CloudMusicDashboard";

export const metadata: Metadata = {
  title: "CloudMusic — Painel Administrativo",
  description: "Painel CloudMusic de gestão de conteúdo do Karaokê da Longevidade.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CloudMusicPage() {
  return <CloudMusicDashboard />;
}
