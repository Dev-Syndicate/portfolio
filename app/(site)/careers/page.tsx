import { Mail } from "lucide-react";

import { careers, site, type ApplicationKind } from "@/lib/content";
import { pageMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Bloom } from "@/components/ui/bloom";
import { Reveal } from "@/components/ui/reveal";
import { ApplicationTabs } from "./application-tabs";

const description =
  "Careers at DevSyndicate — apply for a full-time role or an internship in web development, mobile apps, AI & automation, and UI/UX design.";

export const metadata = pageMetadata({
  title: "Careers",
  description,
  path: "/careers",
  keywords: [
    "DevSyndicate careers",
    "DevSyndicate internship",
    "software developer jobs",
    "software development internship",
    "internship for students",
    "apply for internship",
  ],
});

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  /* `?apply=job` or `?apply=internship` opens that form. Internship is the
     default, so a bare /careers link still lands students on their form. */
  const { apply } = await searchParams;
  const initial: ApplicationKind = apply === "job" ? "job" : "internship";

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/careers",
            name: "Careers — DevSyndicate",
            description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Careers", path: "/careers" },
          ]),
        ]}
      />
      <PageHeader eyebrow="Careers" title={careers.heading} intro={careers.intro} />

      {/* Anchored so every "Apply" link on the site lands on the toggle
          rather than the top of the page. */}
      <section
        id="apply"
        aria-label="Apply"
        className="section-y-sm pb-24"
        style={{ scrollMarginTop: "5.5rem" }}
      >
        <Reveal className="container-page">
          <ApplicationTabs
            initial={initial}
            aside={
              <>
                <Bloom from="tr" className="p-6">
                  <h2 className="font-medium tracking-tight">How selection works</h2>
                  <ol className="mt-4 flex flex-col gap-4">
                    {careers.steps.map((step, i) => (
                      <li key={step.title} className="flex gap-3">
                        <span
                          aria-hidden
                          className="grid size-7 shrink-0 place-items-center rounded-full border border-hairline bg-wash font-mono text-xs text-foreground tabular-nums"
                        >
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-[0.9375rem] font-medium">{step.title}</p>
                          <p className="mt-0.5 text-sm leading-[1.6] text-muted-foreground">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Bloom>

                <Bloom from="br" className="p-6">
                  <span
                    aria-hidden
                    className="mb-4 grid size-10 place-items-center rounded-full border border-hairline bg-wash text-foreground"
                  >
                    <Mail className="size-[1.125rem]" strokeWidth={1.6} />
                  </span>
                  <h2 className="font-medium tracking-tight">Questions?</h2>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Careers enquiry")}`}
                    className="mt-1.5 inline-block text-[0.9375rem] text-primary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {site.email}
                  </a>
                </Bloom>
              </>
            }
          />
        </Reveal>
      </section>
    </>
  );
}
