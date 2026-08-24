import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabase, WAITLIST_TABLE } from "@/lib/supabase";
import { rateLimit, sweep } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Hand-rolled email check rather than z.email(), so the schema does not
// depend on which zod major is installed.
const emailField = z
  .string()
  .trim()
  .min(3)
  .max(254)
  .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
  .transform((v) => v.toLowerCase());

const schema = z.object({
  email: emailField,
  company: z.string().trim().max(120).default(""),
  business: z.string().trim().max(80).default(""),
  website: z.string().max(200).default(""), // honeypot
});

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  sweep();

  const ip = clientIp(req);
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const { email, company, business, website } = parsed.data;

  // A bot filled the hidden field. Answer 200 so it learns nothing.
  if (website.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const supabase = getSupabase();

  if (!supabase) {
    // No credentials yet. In development keep the form usable; in production
    // fail loudly rather than silently dropping a real signup.
    if (process.env.NODE_ENV === "production") {
      console.error(
        "[waitlist] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY saknas — signup ej sparad:",
        email,
      );
      return NextResponse.json({ error: "not_configured" }, { status: 500 });
    }

    console.warn(`[waitlist] dev-läge utan Supabase. Sparad lokalt: ${email}`);
    const { appendFile } = await import("node:fs/promises");
    await appendFile(
      ".waitlist-local.jsonl",
      `${JSON.stringify({ email, company, business, at: new Date().toISOString() })}\n`,
      "utf8",
    );
    return NextResponse.json({ ok: true, stored: "local" }, { status: 200 });
  }

  const { error } = await supabase.from(WAITLIST_TABLE).insert({
    email,
    company: company || null,
    business: business || null,
    source: "landing",
    user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
  });

  if (error) {
    // 23505 = unique_violation. Already on the list is not a failure.
    if (error.code === "23505") {
      return NextResponse.json({ error: "duplicate" }, { status: 409 });
    }
    console.error("[waitlist] insert misslyckades:", error.message);
    return NextResponse.json({ error: "insert_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
