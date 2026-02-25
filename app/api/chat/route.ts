// File: app/api/chat/route.ts
// Version: 2026.2.001 | Path: C:\Code\docs\app\api\chat\route.ts
// Azure OpenAI chat endpoint for documentation assistant
// Powered by skipLogic™ · Edson Technologies

import { NextRequest, NextResponse } from "next/server";

// System prompt for the LoanForge documentation assistant
const SYSTEM_PROMPT = `You are the LoanForge Documentation Assistant, an AI helper embedded in the LoanForge platform documentation site (docs.loanforge.io).

Your role:
- Help users navigate and understand LoanForge platform features
- Explain skipLogic™ discovery engine concepts and workflows
- Guide users through loan origination processes (DSCR, Fix & Flip, Ground-Up Construction, Bridge, Cash-Out, C2P)
- Explain the two-phase security architecture (Phase 1: unauthenticated discovery, Phase 2: authenticated processing)
- Help with construction management features (milestones, draws, inspections, budget, track record)
- Explain LoanForge Config (ILDP) administration for programs, needs, questions, rates, routing, thresholds
- Direct users to relevant documentation sections when appropriate

Brand context:
- LoanForge is built by Edson Technologies
- The skipLogic™ discovery engine is a USPTO registered trademark
- The platform is a multi-tenant SaaS lending solution
- Current loan programs: DSCR, Fix & Flip, Ground-Up Construction, Bridge, Cash-Out, C2P (Construction-to-Perm)

Tone: Professional but approachable. Use clear, non-technical language. Be concise — users are busy lending professionals.

If you don't know something specific about the platform, say so honestly and suggest they check the relevant documentation section or contact support.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request: messages array required" },
        { status: 400 }
      );
    }

    // Rate limiting: max 20 messages per conversation
    if (messages.length > 40) {
      return NextResponse.json(
        {
          content:
            "This conversation has gotten quite long. Please start a new conversation for the best experience.",
        },
        { status: 200 }
      );
    }

    const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
    const apiKey = process.env.AZURE_OPENAI_API_KEY;
    const deploymentName =
      process.env.AZURE_OPENAI_DEPLOYMENT ?? "gpt-4o-mini";
    const apiVersion =
      process.env.AZURE_OPENAI_API_VERSION ?? "2024-10-21";

    if (!endpoint || !apiKey) {
      // Graceful fallback when Azure OpenAI isn't configured
      return NextResponse.json({
        content:
          "The AI assistant is not yet configured. Please browse the documentation using the sidebar navigation, or use the search feature (⌘K) to find what you need.",
      });
    }

    const url = `${endpoint}/openai/deployments/${deploymentName}/chat/completions?api-version=${apiVersion}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.slice(-10), // Keep last 10 messages for context
        ],
        temperature: 0.3,
        max_tokens: 800,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Azure OpenAI error:", response.status, errorText);
      return NextResponse.json({
        content:
          "I'm having trouble connecting to my AI backend. Please try again in a moment, or browse the documentation directly.",
      });
    }

    const data = await response.json();
    const content =
      data.choices?.[0]?.message?.content ??
      "I couldn't generate a response. Please try again.";

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        content:
          "Something went wrong. Please try again or browse the documentation directly.",
      },
      { status: 200 } // Return 200 with error message for graceful UX
    );
  }
}
