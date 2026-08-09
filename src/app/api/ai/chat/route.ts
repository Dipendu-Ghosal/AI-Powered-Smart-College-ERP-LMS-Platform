import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateAIResponse, AI_AGENTS } from "@/lib/gemini";
import { z } from "zod";

import { checkRateLimit } from "@/lib/rateLimiter";


const chatRequestSchema = z.object({
  agentKey: z.string().max(30).optional(),
  message: z.string().min(1, "Message is required").max(4000, "Message too long"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        parts: z.string(),
      })
    )
    .max(50)
    .optional(),
});

export async function POST(req: NextRequest) {
  try {
    // Authentication check
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Rate limiting (Redis-backed when configured, otherwise in-memory fallback)
    const userId = (session.user as any)?.id || (session.user as any)?.email || "anonymous";
    const rl = await checkRateLimit(userId);
    if (!rl.allowed) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429, headers: { "X-RateLimit-Remaining": "0", "X-RateLimit-Reset": String(rl.reset) } });
    }

    // Input validation
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { agentKey, message, history } = parsed.data;

    // Validate agent key against whitelist
    const resolvedAgent = agentKey && AI_AGENTS[agentKey] ? agentKey : "tutor";

    // Generate AI response
    try {
      const responseText = await generateAIResponse(resolvedAgent, message, history || []);

      return NextResponse.json({
        success: true,
        agentKey: resolvedAgent,
        reply: responseText,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error("AI generation failed:", err?.message || err);
      return NextResponse.json({ error: "AI service unavailable", details: err?.message }, { status: 503 });
    }
  } catch (error: any) {
    console.error("AI API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
