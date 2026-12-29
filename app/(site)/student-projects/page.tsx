import Link from "next/link";
import { ArrowRight, Check, Info, MessageCircle } from "lucide-react";

import { studentProjects } from "@/lib/content";
import { pageMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { Bloom } from "@/components/ui/bloom";
import { buttonVariants } from "@/components/ui/button";
import { ContactCta } from "@/components/sections/contact-cta";
import { RouteTrack } from "./route-track";

const description =
  "Final year software projects from ₹6,999 per team in web, mobile, cloud, AI agents and generative AI, delivered within 10 days with free PPT and viva prep.";

export const metadata = pageMetadata({
  title: "Final Year Software Projects",
  description,
  path: studentProjects.href,
  keywords: [
    "final year project",
    "final year software projects",
    "college projects for students",
    "BE BTech final year project",
    "full stack web development project",
    "AWS cloud project for students",
    "generative AI LLM project",
    "project with source code and viva preparation",
  ],
});

const { kit, pricing, route, terms, close, whatsapp } = studentProjects;

/* WhatsApp leads: it is where students already talk, and the fastest way to
   send a topic. The form is the second door for anyone who'd rather write. */
function Actions({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <a
        href={whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ size: "lg" })}
      >
        <MessageCircle className="size-4" aria-hidden />
        Send your topic on WhatsApp
      </a>
      <Link
        href={studentProjects.contactHref}
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        {studentProjects.contactLabel}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}

/** Display heading for the price list and route sections. */
function SideHeading({
  id,
  heading,
}: {
  id: string;
  heading: { lead: string; lit: string } | string;
}) {
  return (
    <h2 id={id} className="display display-md">
      {typeof heading === "string" ? (
        <span className="lit">{heading}</span>
      ) : (
        <>
          <span className="lead">{heading.lead}</span>
          <span className="lit">{heading.lit}</span>
        </>
      )}
    </h2>
  );
}

/**
 * Final year software projects for college students.
 *
 * Built for a student arriving from Instagram or WhatsApp on a phone, usually
 * close to a deadline, with three questions: what does it cost, how fast, and
 * what do I walk into my viva with. The hero answers all three; the price list
 * merges domains and prices into one table; and the route — topic to viva, with
 * each payment on the step where it falls — is the page's one animated moment.
 * Left-aligned throughout, unlike the centred interior pages, so it reads as a
 * price sheet rather than a brochure. Every fact comes from the student
 * brochure via `studentProjects` in content.ts.
 */
export default function StudentProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: studentProjects.href,
            name: "Final Year Software Projects | DevSyndicate",
            description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Student Projects", path: studentProjects.href },
          ]),
        ]}
      />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="sp-heading" className="relative isolate overflow-hidden">
        {/* The interior-page dome, pulled to the left over the headline. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-[26rem] -left-40 h-[44rem] w-[70rem] max-w-[160vw] rounded-[50%] bg-[radial-gradient(closest-side,var(--bloom-core),var(--bloom-mid)_38%,var(--bloom-none)_70%)] opacity-50 blur-2xl" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_0%,transparent_30%,var(--background)_82%)]" />
        </div>

        <div className="container-page grid gap-12 pt-32 pb-16 sm:pt-40 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted-foreground">{studentProjects.eyebrow}</p>

            <h1 id="sp-heading" className="display display-lg mt-5">
              <span className="lead">{studentProjects.heading.lead}</span>
              <span className="lit">{studentProjects.heading.lit}</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.7] text-muted-foreground text-pretty sm:text-lg">
              {studentProjects.intro}
            </p>

            <Actions className="mt-9" />

            <dl className="mt-12 grid max-w-2xl grid-cols-1 gap-5 border-t border-hairline pt-6 sm:grid-cols-3 sm:gap-6">
              {studentProjects.facts.map((fact) => (
                <div key={fact.value}>
                  <dt className="text-lg font-semibold tracking-tight tabular-nums">
                    {fact.value}
                  </dt>
                  <dd className="mt-0.5 text-sm text-muted-foreground">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* What a student walks into their viva with — the strongest reason
              to choose us, so it sits beside the headline, not below it. */}
          <div className="lg:col-span-5 lg:self-end">
            <Bloom from="tr" soft={false} className="p-7 sm:p-8">
              <h2 className="text-lg font-semibold tracking-tight">{kit.heading}</h2>
              <ul className="mt-5 flex flex-col">
                {kit.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex gap-3.5 border-t border-hairline py-4 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-foreground text-background"
                    >
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                    <div>
                      <p className="text-[0.9375rem] font-medium">{item.name}</p>
                      <p className="mt-0.5 text-sm leading-[1.55] text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Bloom>
          </div>
        </div>
      </section>

      {/* ── Price list ────────────────────────────────────────────────────
          Domains and prices in one table: the domain, what you could build in
          it, and where its price starts. */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="section-y"
        style={{ scrollMarginTop: "5.5rem" }}
      >
        {/* Three grid items so a phone reads heading → prices → notes, while
            from lg the notes sit under the heading beside the table. */}
        <div className="container-page grid gap-x-10 gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <SideHeading id="pricing-heading" heading={pricing.heading} />
            <p className="text-[0.9375rem] leading-[1.65] text-muted-foreground">
              {pricing.note}
            </p>
          </div>

          <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Starting price per team for each project domain
              </caption>
              <thead>
                <tr className="text-sm text-muted-foreground">
                  <th scope="col" className="pb-4 font-normal">
                    {pricing.columns.domain}
                  </th>
                  <th scope="col" className="pb-4 text-right font-normal">
                    {pricing.columns.price}
                  </th>
                </tr>
              </thead>
              <tbody>
                {pricing.domains.map((domain) => (
                  <tr key={domain.name} className="border-t border-hairline align-baseline">
                    <th scope="row" className="py-6 pr-6 font-normal">
                      <span className="block text-lg font-medium tracking-tight sm:text-xl">
                        {domain.name}
                      </span>
                      <span className="mt-1.5 block text-sm leading-[1.55] text-muted-foreground">
                        {domain.examples}
                      </span>
                    </th>
                    <td className="py-6 text-right text-2xl font-semibold tracking-tight whitespace-nowrap tabular-nums sm:text-[2rem]">
                      {domain.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-12">
              <h3 className="font-medium tracking-tight">{pricing.addOns.heading}</h3>
              <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
                {pricing.addOns.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-t border-hairline py-3.5 text-[0.9375rem]"
                  >
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="shrink-0 font-semibold tabular-nums">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Actions className="mt-12" />
          </div>

          <div className="flex flex-col gap-8 lg:col-span-4 lg:col-start-1 lg:row-start-2">
            {[pricing.idea, pricing.referral].map((block) => (
              <div key={block.title} className="border-t border-hairline pt-5">
                <p className="font-medium tracking-tight">{block.title}</p>
                <p className="mt-1 text-sm leading-[1.6] text-muted-foreground">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── From topic to viva ────────────────────────────────────────── */}
      <section aria-labelledby="route-heading" className="section-y">
        <div className="container-page">
          <div className="max-w-2xl">
            <SideHeading id="route-heading" heading={route.heading} />
            <p className="mt-5 text-[1.0625rem] leading-[1.7] text-muted-foreground sm:text-lg">
              {route.intro}
            </p>
          </div>
          <div className="mt-14 lg:mt-20">
            <RouteTrack steps={route.steps} />
          </div>
        </div>
      </section>

      {/* ── Before you book ───────────────────────────────────────────────
          One panel, not a grid of equal tiles: terms grouped by what they
          mean for the student, and college rules set apart at the foot as the
          one note to act on. */}
      <section aria-labelledby="terms-heading" className="section-y-sm">
        <div className="container-page">
          <div className="rounded-[1.75rem] border border-hairline bg-wash p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <h2
                id="terms-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {terms.heading}
              </h2>
              <p className="text-[0.9375rem] text-muted-foreground">{terms.intro}</p>
            </div>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
              {terms.groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-sm text-muted-foreground">{group.title}</h3>
                  <dl className="mt-4">
                    {group.items.map((item) => (
                      <div key={item.title} className="border-t border-hairline py-4">
                        <dt className="text-[0.9375rem] font-medium">{item.title}</dt>
                        <dd className="mt-1 text-sm leading-[1.6] text-muted-foreground">
                          {item.body}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-hairline-strong bg-background p-5">
              <Info aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
              <p className="text-[0.9375rem] leading-[1.6]">
                <span className="font-medium">{terms.collegeRules.title}.</span>{" "}
                <span className="text-muted-foreground">{terms.collegeRules.body}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        heading={close.heading}
        body={close.body}
        button={{ label: studentProjects.contactLabel, href: studentProjects.contactHref }}
      />
    </>
  );
}
