"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PhoneMenu } from "@/components/PhoneMenu";
import { trackContact } from "@/lib/track";

// Fixed bottom call/book bar on mobile — appears once the hero is scrolled past.
// The home page keeps the phone number in its fixed top bar, so the number is not
// repeated here. Other pages scroll their header away, so the bar carries it there.
export function MobileCTA() {
  const [show, setShow] = useState(false);
  const home = usePathname() === "/";

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-hairline bg-paper/90 pl-4 pr-20 pt-3 backdrop-blur-md transition-transform duration-500 ease-xdr md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      {!home && <PhoneMenu placement="bar" />}
      <Link
        href="/#contact"
        onClick={() => trackContact("book_click")}
        className="pulse-cta flex h-12 flex-1 items-center whitespace-nowrap justify-center rounded-md bg-accent text-sm font-semibold text-ink"
      >
        Book a Repair
      </Link>
    </div>
  );
}
