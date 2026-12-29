"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, GraduationCap, X } from "lucide-react";

import { studentProjects } from "@/lib/content";
import { Bloom } from "@/components/ui/bloom";
import { Chip } from "@/components/ui/chip";
import { buttonVariants } from "@/components/ui/button";

const promo = studentProjects.promo;

/* Keyed by season, so bumping `promo.season` shows the card to everyone again. */
const SEEN_KEY = `ds:student-promo:${promo.season}`;

/** Wait before sliding in, so the hero gets the first look. */
const SHOW_AFTER_MS = 2500;

/** True while the season is on: switched on and not past its last day. */
function inSeason() {
  if (!promo.enabled) return false;
  if (!promo.endsOn) return true;
  // Inclusive of the whole last day, in the visitor's own time zone.
  return new Date() <= new Date(`${promo.endsOn}T23:59:59`);
}

/* Storage can be blocked (private windows, strict settings) — treat that as
   "not seen" for reading and silently skip writing. */
function hasSeen() {
  try {
    return window.localStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(SEEN_KEY, new Date().toISOString());
  } catch {
    /* ignore */
  }
}

/**
 * Seasonal home-page card announcing student projects to first-time visitors.
 *
 * A corner card rather than a modal: it never blocks the page or steals focus
 * (full-screen interstitials on mobile also cost search ranking). It appears
 * once per browser per season — marked seen the moment it shows — and is
 * switched on and off from `studentProjects.promo` in content.ts. Rendered
 * client-side only, so it can't flash for returning visitors.
 */
export function StudentPromo() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!inSeason() || hasSeen()) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setOpen(true);
    }, SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          aria-label="Student projects offer"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-4 bottom-4 z-40 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[24rem]"
        >
          <Bloom
            from="tl"
            soft={false}
            className="bg-background/95 p-6 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md"
          >
            {/* Label and close share a row, so the button can never sit on
                top of the chip at any width. */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <Chip>
                  <GraduationCap className="size-3.5" aria-hidden />
                  {promo.eyebrow}
                </Chip>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="-mt-1.5 -mr-2 grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-wash hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <h2 className="mt-4 text-lg leading-snug font-semibold tracking-tight text-balance">
              {promo.heading}
            </h2>
            <p className="mt-2 text-sm leading-[1.6] text-muted-foreground text-pretty">
              {promo.body}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link
                href={studentProjects.href}
                onClick={() => setOpen(false)}
                className={buttonVariants({ size: "md" })}
              >
                {promo.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={buttonVariants({ variant: "ghost", size: "md" })}
              >
                {promo.dismiss}
              </button>
            </div>
          </Bloom>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
