import { NextRequest, NextResponse } from "next/server";
import { createOrder, calculateVerifiedPrice } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerName, email, memory, storage, finish, paymentMethod } = body;

    if (!email || !memory || !storage || !finish) {
      return NextResponse.json(
        { error: "Missing required checkout fields" },
        { status: 400 }
      );
    }

    // Verify price server-side (anti-tamper)
    const verifiedPrice = calculateVerifiedPrice(memory, storage);

    const order = await createOrder({
      customerName: customerName || "Guest Purchaser",
      email,
      memory,
      storage,
      finish,
      paymentMethod: paymentMethod || "Apple Pay",
    });

    return NextResponse.json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        email: order.email,
        item: `MacBook Air 13" (M4, ${order.memory}, ${order.storage}, ${order.finish})`,
        totalPrice: verifiedPrice,
        status: order.status,
        paymentMethod: order.paymentMethod,
        estimatedDelivery: "2-3 business days · Free delivery",
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
