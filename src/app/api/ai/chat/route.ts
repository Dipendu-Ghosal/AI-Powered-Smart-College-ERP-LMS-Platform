import { NextRequest, NextResponse } from "next/server";
import { generateAIResponse } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { agentKey, message, history } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message prompt is required" },
        { status: 400 }
      );
    }

    const responseText = await generateAIResponse(agentKey || "tutor", message, history || []);

    return NextResponse.json({
      success: true,
      agentKey,
      reply: responseText,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("AI API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
