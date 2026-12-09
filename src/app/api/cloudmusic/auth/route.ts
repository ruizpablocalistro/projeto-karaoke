import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  isAuthenticated,
  isUsingDefaultPassword,
  SESSION_COOKIE_NAME,
  verifyPassword,
} from "@/lib/admin-auth";
import { getStorageMode } from "@/lib/content-store";

export async function GET() {
  const authenticated = await isAuthenticated();
  return NextResponse.json({
    authenticated,
    storageMode: getStorageMode(),
    usingDefaultPassword: isUsingDefaultPassword(),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = body.password ?? "";

    if (!verifyPassword(password)) {
      return NextResponse.json(
        { error: "Senha incorreta. Tente novamente." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({
      ok: true,
      storageMode: getStorageMode(),
      usingDefaultPassword: isUsingDefaultPassword(),
    });
    response.cookies.set({
      ...getSessionCookieOptions(),
      value: token,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Erro ao autenticar no CloudMusic." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    path: "/",
    maxAge: 0,
  });
  return response;
}
