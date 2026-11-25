export default function Footer() {
  return (
    <footer className="bg-apple-void text-apple-muted text-[11px] border-t border-white/[0.06] py-10 md:py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-2 border-b border-white/[0.06] pb-6 leading-relaxed">
          <p>
            1. Battery life testing conducted by Apple in February 2025 using
            preproduction 13-inch MacBook Air systems with Apple M4.
          </p>
          <p>
            2. Actual diagonal screen size of the 13.6-inch MacBook Air is 13.6
            inches.
          </p>
          <p>
            3. Pricing shown is for reference only and does not represent
            official Apple pricing.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>Copyright © 2025 Apple Inc. All rights reserved.</div>
          <div className="flex flex-wrap gap-4">
            <a className="hover:text-white transition" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-white transition" href="#">
              Terms of Use
            </a>
            <a className="hover:text-white transition" href="#">
              Sales Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
