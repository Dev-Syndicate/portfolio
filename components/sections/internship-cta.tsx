import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { careers } from "@/lib/content";
import { Bloom } from "@/components/ui/bloom";
import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";

const internship = careers.internship;

/**
 * Home-page internship band.
 *
 * An asymmetric split — the pitch and the Apply button on the left, the four
 * tracks on the right — so it doesn't share a shape with the single centred
 * panel of the close that follows it. Anchored at `#internship`. Both buttons
 * open /careers with the internship form already selected.
 */
export function InternshipCta() {
  return (
    <section
      id="internship"
      aria-labelledby="internship-heading"
      className="section-y"
      style={{ scrollMarginTop: "5.5rem" }}
    >
      <div className="container-page">
        <Reveal>
          <Bloom from="tl" soft={false} className="p-7 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="flex flex-col items-start gap-6 lg:col-span-5">
                <Chip>
                  <GraduationCap className="size-3.5" aria-hidden />
                  Internship
                </Chip>

                <h2 id="internship-heading" className="display display-md">
                  <span className="lead">{internship.heading.lead}</span>
                  <span className="lit">{internship.heading.lit}</span>
                </h2>

                <p className="text-[1.0625rem] leading-[1.7] text-muted-foreground text-pretty">
                  {internship.intro}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={careers.applyHref("internship")}
                    className={buttonVariants({ size: "lg" })}
                  >
                    {internship.cta}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <Link
                    href="/careers?apply=internship"
                    className={buttonVariants({ variant: "outline", size: "lg" })}
                  >
                    Programme details
                  </Link>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:self-center">
                {internship.tracks.map((track) => (
                  <li
                    key={track.name}
                    className="rounded-2xl border border-hairline bg-wash p-5"
                  >
                    <p className="font-medium tracking-tight">{track.name}</p>
                    <p className="mt-1.5 text-sm leading-[1.6] text-muted-foreground">
                      {track.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Bloom>
        </Reveal>
      </div>
    </section>
  );
}
