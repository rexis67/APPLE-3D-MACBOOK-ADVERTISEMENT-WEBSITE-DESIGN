import { NextRequest, NextResponse } from "next/server";
import { createSavedBuild, getSavedBuild } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { memory, storage, finish } = body;

    if (!memory || !storage || !finish) {
      return NextResponse.json(
        { error: "Missing required configuration fields" },
        { status: 400 }
      );
    }

    const saved = await createSavedBuild({ memory, storage, finish });
    return NextResponse.json({ success: true, build: saved });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Share code required" }, { status: 400 });
  }

  const build = await getSavedBuild(code);
  if (!build) {
    return NextResponse.json({ error: "Build not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, build });
}
