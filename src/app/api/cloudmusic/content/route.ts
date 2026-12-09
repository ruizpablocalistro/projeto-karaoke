import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/admin-auth";
import {
  getSiteContent,
  getStorageMode,
  saveSiteContent,
} from "@/lib/content-store";
import type { SiteContent } from "@/types/cms";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({
    content,
    storageMode: getStorageMode(),
  });
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: "Sessão expirada. Faça login novamente no CloudMusic." },
      { status: 401 }
    );
  }

  try {
    const payload = (await request.json()) as SiteContent;
    const saved = await saveSiteContent(payload);

    // Atualiza instantaneamente a página inicial em produção na Vercel
    revalidatePath("/");

    return NextResponse.json({
      ok: true,
      content: saved,
      storageMode: getStorageMode(),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Não foi possível salvar as alterações.",
      },
      { status: 500 }
    );
  }
}
