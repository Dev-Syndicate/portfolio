import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Database,
  Globe,
  PenTool,
  Smartphone,
  Workflow,
} from "lucide-react";

import { studentProjects } from "@/lib/content";
import { pageMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeader } from "@/components/ui/section";
import { Bloom, type BloomFrom } from "@/components/ui/bloom";
import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ContactCta } from "@/components/sections/contact-cta";

const description =
  "College projects built with you — mini, final-year, and custom projects in web, mobile, AI & ML, and automation, with source code, report, and viva prep.";

export const metadata = pageMetadata({
  title: "Student Projects",
  description,
  path: studentProjects.href,
  keywords: [
    "final year project",
    "college projects for students",
    "mini project for students",
    "BE BTech final year project",
    "MCA final year project",
    "AI ML project for students",
    "web development project for students",
    "project with source code and report",
  ],
});

/* Icons by position, matching the order of `studentProjects.areas.items`. */
const areaIcons = [Globe, Smartphone, BrainCircuit, Database, Workflow, PenTool];

/* Vary the light across the grid so six cards don't read as one tiled box. */
const areaLight: BloomFrom[] = ["tl", "t", "tr", "bl", "b", "br"];

const { areas, packages, steps, faq, close } = studentProjects;

/**
 * Academic project builds for college students.
 *
 * Kept off the main nav and out of /services: the rest of the site speaks to
 * businesses, and student packages beside "Business systems" would blur that.
 * There are no published prices — every package ends in an enquiry that opens
 * the contact form with the student option already selected.
 */
export default function StudentProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: studentProjects.href,
            name: "Student Projects — DevSyndicate",
            description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Student Projects", path: studentProjects.href },
          ]),
        ]}
      />

      <PageHeader
        eyebrow={studentProjects.eyebrow}
        title={studentProjects.heading}
        intro={studentProjects.intro}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={studentProjects.contactHref}
            className={buttonVariants({ size: "lg" })}
          >
            {studentProjects.contactLabel}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="#packages"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            See packages
          </Link>
        </div>
      </PageHeader>

      {/* ── What we can build ─────────────────────────────────────────── */}
      <Section aria-labelledby="areas-heading">
        <SectionHeader id="areas-heading" heading={areas.heading} intro={areas.intro} />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.items.map((area, i) => {
            const Icon = areaIcons[i];
            return (
              <Reveal as="li" key={area.name} delay={i * 0.04}>
                <Bloom from={areaLight[i]} className="h-full p-6">
                  <span
                    aria-hidden
                    className="mb-5 grid size-10 place-items-center rounded-full border border-hairline bg-wash text-foreground"
                  >
                    <Icon className="size-[1.125rem]" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-medium tracking-tight">{area.name}</h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-muted-foreground">
                    {area.body}
                  </p>
                </Bloom>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* ── Packages and pricing ──────────────────────────────────────────
          Anchored so the header's "See packages" lands here. Each card ends
          in the enquiry rather than a number — pricing is quoted per project. */}
      <Section id="packages" aria-labelledby="packages-heading">
        <SectionHeader
          id="packages-heading"
          heading={packages.heading}
          intro={packages.intro}
        />

        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {packages.items.map((pkg, i) => {
            const featured = "featured" in pkg && pkg.featured;
            return (
              <Reveal as="li" key={pkg.name} delay={i * 0.06}>
                <Bloom
                  from={featured ? "t" : i === 0 ? "tl" : "tr"}
                  soft={!featured}
                  className={cn(
                    "flex h-full flex-col p-7",
                    featured && "lg:-my-3 lg:py-10",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-medium tracking-tight">{pkg.name}</h3>
                    {featured ? <Chip>Most chosen</Chip> : null}
                  </div>
                  <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
                    {pkg.blurb}
                  </p>

                  <ul className="mt-6 flex flex-col gap-3">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.9375rem]">
                        <Check
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          strokeWidth={2}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* The cost area: no figure, just the way to get one. */}
                  <div className="mt-auto pt-8">
                    <div className="rule-fade mb-6" />
                    <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
                      {packages.priceNote}
                    </p>
                    <Link
                      href={studentProjects.contactHref}
                      className={cn(
                        buttonVariants({ variant: featured ? "primary" : "outline" }),
                        "mt-3 w-full justify-center",
                      )}
                    >
                      {studentProjects.contactLabel}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </Bloom>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <Section aria-labelledby="steps-heading">
        <SectionHeader id="steps-heading" heading={steps.heading} />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.items.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 0.05}
              className="h-full rounded-2xl border border-hairline bg-wash p-6"
            >
                <span
                  aria-hidden
                  className="grid size-8 place-items-center rounded-full border border-hairline bg-background font-mono text-xs text-foreground tabular-nums"
                >
                  {i + 1}
                </span>
                <p className="mt-5 font-medium tracking-tight">{step.title}</p>
                <p className="mt-1.5 text-sm leading-[1.6] text-muted-foreground">
                  {step.body}
                </p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <Section aria-labelledby="faq-heading">
        <SectionHeader id="faq-heading" heading={faq.heading} />

        <dl className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          {faq.items.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-hairline bg-wash p-6"
            >
              <dt className="font-medium tracking-tight">{item.q}</dt>
              <dd className="mt-2 text-sm leading-[1.65] text-muted-foreground">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <ContactCta
        heading={close.heading}
        body={close.body}
        button={{ label: studentProjects.contactLabel, href: studentProjects.contactHref }}
      />
    </>
  );
}
