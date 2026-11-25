import { NextRequest, NextResponse } from "next/server";
import { PRICING_MATRIX, calculateVerifiedPrice } from "@/lib/db";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface BotResponse {
  reply: string;
  suggestions: string[];
  action?: {
    label: string;
    href: string;
  };
}

function generateAppleSpecialistReply(query: string): BotResponse {
  const q = query.toLowerCase().trim();

  // 1. Feedback / Review / Rating intent
  if (
    /\b(review|feedback|rate|rating|complaint|issue|bug|comment|testimonial)\b/.test(q)
  ) {
    return {
      reply:
        "We'd love to hear your thoughts! You can share a product review, leave site feedback, or submit any general query in our Customer Reviews & Feedback section at the end of the page. Every submission is saved and displayed live.",
      suggestions: [
        "Compare M4 vs M2",
        "Which RAM should I pick?",
        "Show me the finishes",
      ],
      action: {
        label: "Go to Reviews & Feedback",
        href: "#feedback",
      },
    };
  }

  // 2. Price / Cost / Configurator / Buy
  if (/\b(price|cost|how much|buy|order|configur|discount|apple pay)\b/.test(q)) {
    const base256 = calculateVerifiedPrice("16 GB", "256 GB");
    const base512 = calculateVerifiedPrice("16 GB", "512 GB");
    const mid = calculateVerifiedPrice("24 GB", "1 TB");
    const max = calculateVerifiedPrice("32 GB", "2 TB");
    return {
      reply:
        `The MacBook Air 13" with M4 starts at $${base256.toLocaleString()} (16 GB / 256 GB) and $${base512.toLocaleString()} for the 16 GB / 512 GB configuration.\n\nPopular builds:\n• 24 GB / 1 TB: $${mid.toLocaleString()}\n• Maxed 32 GB / 2 TB: $${max.toLocaleString()}\n\nYou can customize your memory, storage, and finish and check out with Apple Pay right in the Configurator.`,
      suggestions: [
        "16 GB vs 24 GB memory?",
        "What finishes are available?",
        "Tell me about Apple Intelligence",
      ],
      action: {
        label: "Open Configurator",
        href: "#configurator",
      },
    };
  }

  // 3. Memory / RAM / Storage / SSD recommendations
  if (/\b(ram|memory|16gb|24gb|32gb|storage|ssd|256|512|1tb|2tb|spec)\b/.test(q)) {
    return {
      reply:
        "All MacBook Air M4 models now start with 16 GB of unified memory—great for multitasking, Apple Intelligence, and creative apps.\n\n• 16 GB: Ideal for everyday productivity, browsing, coding, and photo editing.\n• 24 GB: Sweet spot for Docker, Xcode, 4K timeline editing, and heavy multitasking.\n• 32 GB: Best for local LLMs, large Figma/3D projects, and pro workflows.\n\nFor storage, 512 GB is the most balanced starting point if you keep media or repositories locally.",
      suggestions: [
        "How much does 24 GB / 1 TB cost?",
        "Compare M4 vs M1",
        "Tell me about the display",
      ],
      action: {
        label: "Configure Memory & SSD",
        href: "#configurator",
      },
    };
  }

  // 4. M4 Chip / Performance / Compare M1 / M2
  if (/\b(m4|m1|m2|m3|chip|cpu|gpu|fast|speed|perform|benchmark|compare|fanless|heat)\b/.test(q)) {
    return {
      reply:
        "The Apple M4 chip brings a 10-core CPU, up to a 10-core GPU with hardware-accelerated ray tracing, and a 16-core Neural Engine—all inside a completely silent, fanless enclosure.\n\nCompared to M1, M4 is up to 2x faster in everyday workflows and noticeably snappier with Apple Intelligence tasks, while still delivering up to 18 hours of battery life.",
      suggestions: [
        "How long does the battery last?",
        "Does it support external monitors?",
        "Which RAM should I pick?",
      ],
      action: {
        label: "View M4 Comparator",
        href: "#compare",
      },
    };
  }

  // 5. Finishes / Colors
  if (/\b(color|colour|finish|sky blue|silver|starlight|midnight)\b/.test(q)) {
    return {
      reply:
        `MacBook Air M4 comes in four anodized aluminum finishes: ${PRICING_MATRIX.finishes.join(", ")}.\n\nSky Blue is the signature new metallic hue with a subtle cool shimmer, Midnight offers a deep stealth look, Starlight blends warm gold and silver tones, and Silver is the timeless classic.`,
      suggestions: [
        "Configure my MacBook Air",
        "Check full specs",
        "Leave a review",
      ],
      action: {
        label: "Explore Finishes",
        href: "#finishes",
      },
    };
  }

  // 6. Display / Screen / External Monitors
  if (/\b(display|screen|retina|monitor|6k|nits|brightness|camera|webcam)\b/.test(q)) {
    return {
      reply:
        "It features a 13.6-inch Liquid Retina display with 500 nits of brightness, P3 wide color, and True Tone—plus a 12MP Center Stage camera with Desk View.\n\nA huge M4 upgrade: it supports up to two 6K external displays simultaneously even with the laptop lid open!",
      suggestions: [
        "What ports does it have?",
        "How is the battery life?",
        "Configure & Price",
      ],
      action: {
        label: "See Display Showcase",
        href: "#display",
      },
    };
  }

  // 7. Battery / Charging / Ports / Weight / Portability
  if (/\b(battery|charge|magsafe|port|thunderbolt|usb|weight|thin|portable|hours)\b/.test(q)) {
    return {
      reply:
        "You get up to 18 hours of battery life on a single charge, with fast charging via MagSafe 3 (50% in about 30 minutes with a 70W USB-C adapter).\n\nPorts include MagSafe 3, two Thunderbolt 4 (USB-C) ports, and a 3.5mm high-impedance headphone jack—all in a 1.24 kg (2.7 lb) chassis that's just 11.3 mm thin.",
      suggestions: [
        "Tell me about Apple Intelligence",
        "Compare M4 vs M2",
        "Leave feedback",
      ],
      action: {
        label: "View Full Specs",
        href: "#specs",
      },
    };
  }

  // 8. Apple Intelligence / AI features
  if (/\b(apple intelligence|ai|siri|writing tools|genmoji|image playground)\b/.test(q)) {
    return {
      reply:
        "MacBook Air M4 is built from the ground up for Apple Intelligence—bringing system-wide Writing Tools (rewrite, proofread, summarize), Image Playground, Genmoji, and a smarter, more conversational Siri, processed with Private Cloud Compute and on-device privacy.",
      suggestions: [
        "Which RAM is best for AI?",
        "How much does it cost?",
        "Leave a review",
      ],
      action: {
        label: "Try Apple Intelligence Section",
        href: "#apple-intelligence",
      },
    };
  }

  // 9. Greetings
  if (/^(hi|hello|hey|good morning|good evening|yo|sup)\b/.test(q)) {
    return {
      reply:
        "Hello! I'm your Apple Specialist for the MacBook Air 13\" with M4. Ask me anything about specs, M4 performance, Sky Blue & other finishes, memory recommendations, pricing, or share your feedback!",
      suggestions: [
        "Compare M4 vs M2",
        "Which RAM should I pick?",
        "What's the starting price?",
        "Leave feedback or review",
      ],
    };
  }

  // 10. General / Open-ended query fallback
  return {
    reply:
      `Great question about "${query.trim().slice(0, 80)}${query.length > 80 ? "..." : ""}". While I specialize in the MacBook Air 13" with M4 (specs, pricing starting at $999, finishes, display, battery, and Apple Intelligence), you can also submit any custom query or product feedback directly in our Reviews & Feedback section below so our team can review it.`,
    suggestions: [
      "What's new in M4?",
      "Which configuration is best for me?",
      "Go to Reviews & Feedback",
    ],
    action: {
      label: "Submit Query in Feedback",
      href: "#feedback",
    },
  };
}

async function tryExternalLLM(messages: ChatMessage[]): Promise<string | null> {
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!openaiKey) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.6,
        max_tokens: 300,
        messages: [
          {
            role: "system",
            content:
              'You are a concise, friendly Apple Specialist on the MacBook Air 13" with M4 product showcase page. Answer questions accurately about M4 chip, 16GB/24GB/32GB memory, 256GB-2TB SSD, Sky Blue/Silver/Starlight/Midnight finishes, Liquid Retina display, 18-hour battery, Apple Intelligence, and pricing ($999 for 256GB, $1099 base 512GB). Keep answers under 120 words.',
          },
          ...messages.slice(-8),
        ],
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");

    if (!lastUserMessage || !lastUserMessage.content?.trim()) {
      return NextResponse.json(
        { error: "Please enter a message or question." },
        { status: 400 }
      );
    }

    const fallback = generateAppleSpecialistReply(lastUserMessage.content);
    const externalReply = await tryExternalLLM(messages);

    return NextResponse.json({
      reply: externalReply || fallback.reply,
      suggestions: fallback.suggestions,
      action: fallback.action,
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { error: "Unable to process your question right now." },
      { status: 500 }
    );
  }
}
