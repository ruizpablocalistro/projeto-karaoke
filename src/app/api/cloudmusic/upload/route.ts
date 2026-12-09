import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/admin-auth";
import { uploadMediaFile } from "@/lib/content-store";

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: "Não autorizado. Faça login no CloudMusic." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "media");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Nenhum arquivo enviado." },
        { status: 400 }
      );
    }

    const uploaded = await uploadMediaFile(file, folder);
    return NextResponse.json({
      ok: true,
      url: uploaded.url,
      storage: uploaded.storage,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Erro ao enviar a imagem.",
      },
      { status: 400 }
    );
  }
}
