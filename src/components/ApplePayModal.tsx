"use client";

import { useState } from "react";
import { playHapticClick, playChime } from "@/lib/sound";

interface ApplePayModalProps {
  isOpen: boolean;
  onClose: () => void;
  specSummary: string;
  totalPrice: number;
  memory: string;
  storage: string;
  finish: string;
}

export default function ApplePayModal({
  isOpen,
  onClose,
  specSummary,
  totalPrice,
  memory,
  storage,
  finish,
}: ApplePayModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState<{
    orderNumber: string;
    total: number;
  } | null>(null);
  const [customerEmail, setCustomerEmail] = useState("alex.hunter@icloud.com");

  if (!isOpen) return null;

  const handleAuthorizePayment = async () => {
    playHapticClick(1800, 0.05);
    setIsProcessing(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: "Alex Hunter",
          email: customerEmail,
          memory,
          storage,
          finish,
          paymentMethod: "Apple Pay (Visa ···· 4242)",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setTimeout(() => {
          setIsProcessing(false);
          setOrderComplete({
            orderNumber: data.order.orderNumber,
            total: data.order.totalPrice,
          });
          playChime();
        }, 1200);
      } else {
        setIsProcessing(false);
      }
    } catch {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setOrderComplete(null);
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={handleClose}
      />

      {/* Apple Pay Sheet Card */}
      <div
        className="relative w-full max-w-md rounded-3xl bg-[#16161a] border border-white/15 p-6 sm:p-8 text-white shadow-2xl z-10 animate-in fade-in zoom-in-95"
        style={{
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.15)",
        }}
      >
        {!orderComplete ? (
          <>
            {/* Apple Pay Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <svg
                  className="w-8 h-8 fill-current text-white"
                  viewBox="0 0 170 170"
                >
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.69-7.85-11.96-14.42-7.5-11.53-13.1-24.96-16.8-40.29-3.71-15.33-5.56-29.28-5.56-41.87 0-14.47 3.59-26.68 10.77-36.63 7.18-9.95 16.32-15.04 27.42-15.26 4.9.11 10.22 1.41 15.96 3.91 5.74 2.5 9.77 3.75 12.09 3.75 2.12 0 6.24-1.3 12.37-3.91 6.13-2.61 11.43-3.86 15.91-3.75 12.29.54 22.37 4.99 30.24 13.35-10.88 6.64-16.19 15.77-15.92 27.4.27 9.03 3.7 16.59 10.3 22.68 6.6 6.09 14.54 9.47 23.82 10.14-2.17 6.42-4.89 13.06-8.15 19.92zM119.22 31.84c0-7.39 2.66-14.35 7.98-20.88 5.32-6.53 11.96-10.55 19.92-12.06.33 1.09.49 2.06.49 2.93 0 7.39-2.83 14.57-8.48 21.53-5.66 6.96-12.39 10.98-20.19 12.06-.55-1.2-.83-2.39-.83-3.58z" />
                </svg>
                <span className="text-xl font-semibold tracking-tight">Pay</span>
              </div>
              <button
                onClick={handleClose}
                className="text-neutral-400 hover:text-white p-1 text-sm"
              >
                ✕
              </button>
            </div>

            {/* Item Details */}
            <div className="py-5 space-y-4 text-xs">
              <div>
                <span className="text-neutral-400 uppercase tracking-wider text-[10px] block mb-1">
                  Item Selection
                </span>
                <p className="text-sm font-semibold text-white leading-snug">
                  {specSummary}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-2">
                <div className="flex justify-between text-neutral-300">
                  <span>Shipping</span>
                  <span className="text-emerald-400 font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Estimated Tax</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Account Email</span>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="bg-black/40 border border-white/10 rounded px-2 py-0.5 text-right text-white focus:outline-none focus:border-apple-blue"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-baseline justify-between text-base">
                <span className="font-semibold text-white">Total Amount</span>
                <span className="text-2xl font-bold text-white tabular-nums">
                  ${totalPrice.toLocaleString()}.00
                </span>
              </div>
            </div>

            {/* Touch ID / Face ID Apple Pay Button */}
            <button
              onClick={handleAuthorizePayment}
              disabled={isProcessing}
              className="w-full mt-3 py-4 rounded-2xl bg-white hover:bg-neutral-200 text-black font-semibold text-sm flex items-center justify-center gap-2.5 transition-all shadow-xl active:scale-[0.98]"
            >
              {isProcessing ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-black/20 border-t-black animate-spin" />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                  </svg>
                  <span>Double Click or Tap to Pay</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-neutral-500 mt-3">
              Server-verified checkout · Instant confirmation receipt
            </p>
          </>
        ) : (
          /* Order Confirmation Card */
          <div className="py-4 text-center space-y-4 animate-in fade-in">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2 text-2xl border border-emerald-500/30">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Order Confirmed!
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed max-w-xs mx-auto">
              Your MacBook Air is scheduled for preparation. Order details have
              been recorded to the database.
            </p>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-left text-xs space-y-2 font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">Order #:</span>
                <span className="text-white font-bold">
                  {orderComplete.orderNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Billed Total:</span>
                <span className="text-emerald-400 font-bold">
                  ${orderComplete.total.toLocaleString()}.00
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Confirmation Sent:</span>
                <span className="text-neutral-300">{customerEmail}</span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-full mt-4 py-3 rounded-full bg-apple-blue hover:bg-apple-blue-hover text-white text-xs font-semibold tracking-wide transition shadow-lg shadow-apple-blue/20"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
