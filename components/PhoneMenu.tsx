"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/lib/copy";
import { trackContact } from "@/lib/track";

const smsHref = site.phoneHref.replace("tel:", "sms:");

// Phone number: tapping it opens a small choice, Call or Text.
// "header" drops down from the top bar; "bar" opens up from the mobile bottom bar;
// "text" is the plain number inside a page, styled by className.
// The menu stays in the DOM so Google's call tracking can see the number.
export function PhoneMenu({
  overHero = false,
  placement = "header",
  align = "right",
  className = "",
}: {
  overHero?: boolean;
  placement?: "header" | "bar" | "text";
  align?: "left" | "right";
  className?: string;
}) {
  const bar = placement === "bar";
  const text = placement === "text";
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const item = "flex min-h-12 items-center gap-3 rounded-md px-4 text-base font-medium text-ink transition-colors hover:bg-mist";

  return (
    <div ref={root} className={bar ? "relative flex-1" : text ? "relative w-fit" : "relative"} data-phone-menu>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Call or text ${site.phoneDisplay}`}
        onClick={() => setOpen((v) => !v)}
        className={
          text
            ? `whitespace-nowrap ${className}`
            : `inline-flex items-center gap-2 whitespace-nowrap rounded-md border px-3 text-sm font-medium transition-colors ${
                bar ? "h-12 w-full justify-center" : "h-11 sm:px-4"
              } ${overHero ? "border-white/25 text-paper hover:bg-white/10" : "border-hairline text-ink hover:bg-mist"}`
        }
      >
        {!text && (
          <span className="hidden min-[400px]:inline">
            <PhoneIcon />
          </span>
        )}
        <span>{site.phoneDisplay}</span>
      </button>
      <div
        id={menuId}
        hidden={!open}
        className={`absolute z-10 w-52 rounded-lg border border-hairline bg-paper p-1.5 shadow-xl ${bar ? "bottom-full left-0 mb-2" : `${align === "left" ? "left-0" : "right-0"} top-full mt-2`}`}
      >
        <a href={site.phoneHref} className={item} onClick={() => { trackContact("phone"); setOpen(false); }}>
          <PhoneIcon /> Call
        </a>
        <a href={smsHref} className={item} onClick={() => { trackContact("sms"); setOpen(false); }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M4 3h16a2 2 0 012 2v11a2 2 0 01-2 2H9l-5 4v-4a2 2 0 01-2-2V5a2 2 0 012-2z" />
          </svg>
          Text
        </a>
      </div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11 11 0 003.4.55 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11 11 0 00.55 3.4 1 1 0 01-.24 1l-2.2 2.2z" />
    </svg>
  );
}
