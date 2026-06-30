import { NextRequest, NextResponse } from "next/server";
import { loginInput } from "@/lib/validators";
import { checkCredentials, createSessionToken, setSessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = loginInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "参数错误" }, { status: 400 });
  }
  const { email, password } = parsed.data;
  if (!checkCredentials(email, password)) {
    return NextResponse.json({ error: "邮箱或密码错误" }, { status: 401 });
  }
  const token = await createSessionToken(email);
  await setSessionCookie(token);
  return NextResponse.json({ ok: true });
}
