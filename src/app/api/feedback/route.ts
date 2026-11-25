import { NextRequest, NextResponse } from "next/server";
import {
  createFeedback,
  getFeedbackList,
  incrementHelpfulFeedback,
  type FeedbackCategory,
} from "@/lib/db";

const VALID_CATEGORIES: FeedbackCategory[] = [
  "Product Review",
  "Feedback",
  "General Query",
];

export async function GET() {
  try {
    const items = await getFeedbackList();
    const total = items.length;
    const avgRating =
      total > 0
        ? Number(
            (items.reduce((sum, item) => sum + item.rating, 0) / total).toFixed(1)
          )
        : 5.0;

    return NextResponse.json(
      {
        items,
        stats: {
          total,
          avgRating,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Error reading feedback:", err);
    return NextResponse.json(
      { error: "Failed to load customer feedback." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Helpful vote action
    if (body?.action === "helpful" && typeof body?.id === "string") {
      const updated = await incrementHelpfulFeedback(body.id);
      if (!updated) {
        return NextResponse.json({ error: "Review not found." }, { status: 404 });
      }
      return NextResponse.json({ item: updated });
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const finish = typeof body?.finish === "string" ? body.finish.trim() : "";
    const rating = Number(body?.rating ?? 5);
    const category: FeedbackCategory = VALID_CATEGORIES.includes(body?.category)
      ? body.category
      : "Product Review";

    if (!name || !message) {
      return NextResponse.json(
        { error: "Please provide your name and feedback or query." },
        { status: 400 }
      );
    }

    const created = await createFeedback({
      name,
      email: email || undefined,
      rating: Number.isFinite(rating) ? rating : 5,
      category,
      finish: finish || undefined,
      title:
        title ||
        (category === "General Query"
          ? "Product Question"
          : category === "Feedback"
            ? "Customer Feedback"
            : "MacBook Air M4 Review"),
      message,
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    console.error("Error saving feedback:", err);
    return NextResponse.json(
      { error: "Failed to submit feedback." },
      { status: 500 }
    );
  }
}
