"use client";

import { motion, useReducedMotion } from "motion/react";

type Step = { title: string; body: string; pay: string | null };

const DRAW = { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const };

/**
 * "From topic to viva" — the page's one animated moment.
 *
 * Six stops on a single line: horizontal from lg, vertical below it. The line
 * draws itself once as the track enters view. Stops where a payment falls are
 * filled solid, so the payment schedule reads straight off the line without a
 * second chart beside it.
 */
export function RouteTrack({ steps }: { steps: readonly Step[] }) {
  const reduceMotion = useReducedMotion();
  const once = { once: true, margin: "0px 0px -20% 0px" } as const;

  return (
    <div>
      <ol className="relative grid gap-9 lg:grid-cols-6 lg:gap-6">
        {/* Base rail and the drawn line over it. Dots carry the page
            background, so the line passes behind them. */}
        <span
          aria-hidden
          className="absolute top-5 bottom-5 left-5 w-px bg-hairline-strong lg:hidden"
        />
        <motion.span
          aria-hidden
          className="absolute top-5 bottom-5 left-5 w-px origin-top bg-foreground/55 lg:hidden"
          initial={{ scaleY: reduceMotion ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={once}
          transition={DRAW}
        />
        <span
          aria-hidden
          className="absolute inset-x-5 top-5 hidden h-px bg-hairline-strong lg:block"
        />
        <motion.span
          aria-hidden
          className="absolute inset-x-5 top-5 hidden h-px origin-left bg-foreground/55 lg:block"
          initial={{ scaleX: reduceMotion ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={once}
          transition={DRAW}
        />

        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-16 lg:pl-0">
            <span
              aria-hidden
              className={
                step.pay
                  ? "absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-foreground text-sm font-semibold text-background tabular-nums lg:relative"
                  : "absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-hairline-strong bg-background text-sm font-medium text-muted-foreground tabular-nums lg:relative"
              }
            >
              {i + 1}
            </span>

            <div className="lg:mt-6">
              <h3 className="pt-2 font-medium tracking-tight lg:pt-0">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-muted-foreground text-pretty">
                {step.body}
              </p>
              {step.pay ? (
                <p className="mt-3 text-sm font-semibold text-foreground">{step.pay}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-10 flex items-center gap-2.5 text-sm text-muted-foreground">
        <span aria-hidden className="size-2.5 rounded-full bg-foreground" />
        Filled steps are when you pay.
      </p>
    </div>
  );
}
