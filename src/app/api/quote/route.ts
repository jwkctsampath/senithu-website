import { SERVICES } from "@/lib/site-config";
import { NextResponse } from "next/server";

const ALLOWED = new Set(SERVICES.map((s) => s.title));

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name) {
    return NextResponse.json({ ok: false, error: "Name is required" }, { status: 400 });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Valid email is required" },
      { status: 400 }
    );
  }
  if (!ALLOWED.has(service)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid service" },
      { status: 400 }
    );
  }
  if (message.length < 20) {
    return NextResponse.json(
      { ok: false, error: "Message should be at least 20 characters" },
      { status: 400 }
    );
  }

  // Hook for email (Resend, etc.): log in development
  if (process.env.NODE_ENV === "development") {
    console.info("[quote]", { name, email, phone, company, service, message });
  }

  return NextResponse.json({ ok: true });
}
