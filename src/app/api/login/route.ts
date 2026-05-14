import { NextResponse } from "next/server";
import crypto from "node:crypto";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const email = body.email?.trim().toLowerCase() ?? "";
  const password = body.password ?? "";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Invalid email." },
      { status: 400 },
    );
  }
  if (password.length < 1) {
    return NextResponse.json(
      { ok: false, message: "Password is required." },
      { status: 400 },
    );
  }

  // Prototype: accept any well-formed credentials.
  // Replace with a fetch() to your Spring Boot /auth/login endpoint to verify
  // against the real user store and return a JWT.
  return NextResponse.json({
    ok: true,
    userId: crypto.randomUUID(),
    token: `prototype.${crypto.randomBytes(16).toString("hex")}`,
  });
}
