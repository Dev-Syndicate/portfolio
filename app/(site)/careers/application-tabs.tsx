"use client";

import { useRef, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

import { careers, type ApplicationKind } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Bloom } from "@/components/ui/bloom";
import { InternshipForm } from "./internship-form";
import { JobForm } from "./job-form";

const KINDS: { kind: ApplicationKind; Icon: typeof Briefcase }[] = [
  { kind: "internship", Icon: GraduationCap },
  { kind: "job", Icon: Briefcase },
];

/**
 * The toggle between the two applications.
 *
 * Both forms stay mounted and the inactive one is only hidden, so a student
 * who flicks across to look at the other tab doesn't lose what they typed.
 * The choice is mirrored into `?apply=` so the URL in the bar always links
 * back to the form that is open.
 */
export function ApplicationTabs({
  initial,
  aside,
}: {
  initial: ApplicationKind;
  aside: React.ReactNode;
}) {
  const [active, setActive] = useState<ApplicationKind>(initial);
  const tabRefs = useRef<Record<ApplicationKind, HTMLButtonElement | null>>({
    internship: null,
    job: null,
  });

  function select(kind: ApplicationKind, focus = false) {
    setActive(kind);
    window.history.replaceState(null, "", `?apply=${kind}`);
    if (focus) tabRefs.current[kind]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const i = KINDS.findIndex((k) => k.kind === active);
    const next = KINDS[(i + (event.key === "ArrowRight" ? 1 : -1) + KINDS.length) % KINDS.length];
    select(next.kind, true);
  }

  const cards =
    active === "internship" ? careers.internship.tracks : careers.job.roles;

  return (
    <>
      {/* The toggle — a segmented pill, centred above everything it switches. */}
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          role="tablist"
          aria-label="Application type"
          onKeyDown={onKeyDown}
          className="inline-flex rounded-full border border-hairline bg-wash p-1"
        >
          {KINDS.map(({ kind, Icon }) => {
            const selected = active === kind;
            return (
              <button
                key={kind}
                ref={(el) => {
                  tabRefs.current[kind] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${kind}`}
                aria-selected={selected}
                aria-controls={`panel-${kind}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(kind)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium sm:px-6",
                  "transition-colors duration-[var(--duration-fast)]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  selected
                    ? "bg-primary text-primary-foreground shadow-[var(--elevation-1)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {careers[kind].label}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted-foreground">{careers[active].blurb}</p>
      </div>

      {/* What the open tab covers — internship tracks or open roles. */}
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <li key={card.name}>
            <Bloom
              from={(["tl", "t", "t", "tr"] as const)[i % 4]}
              className="h-full p-6"
            >
              <p className="font-medium tracking-tight">{card.name}</p>
              <p className="mt-2 text-[0.9375rem] leading-[1.7] text-muted-foreground">
                {card.body}
              </p>
            </Bloom>
          </li>
        ))}
      </ul>

      <div className="mt-4 grid items-start gap-4 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6">
        <Bloom from="tl" soft={false} className="p-7 sm:p-10">
          {KINDS.map(({ kind }) => (
            <div
              key={kind}
              role="tabpanel"
              id={`panel-${kind}`}
              aria-labelledby={`tab-${kind}`}
              hidden={active !== kind}
            >
              <h2 className="mb-6 text-2xl font-medium tracking-tight">
                {careers[kind].cta}
              </h2>
              {kind === "internship" ? <InternshipForm /> : <JobForm />}
            </div>
          ))}
        </Bloom>

        <div className="flex flex-col gap-3 lg:sticky lg:top-28">{aside}</div>
      </div>
    </>
  );
}
