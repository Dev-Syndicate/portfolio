import { Mail } from "lucide-react";

import { internship, site } from "@/lib/content";
import { pageMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Bloom } from "@/components/ui/bloom";
import { Reveal } from "@/components/ui/reveal";
import { InternshipForm } from "./internship-form";

const description =
  "Apply for an internship at DevSyndicate — real engineering work in web development, mobile apps, AI & automation, and UI/UX design. Submit your details online.";

export const metadata = pageMetadata({
  title: "Internship",
  description,
  path: "/internship",
  keywords: [
    "DevSyndicate internship",
    "software development internship",
    "web development internship",
    "internship for students",
    "apply for internship",
  ],
});

export default function InternshipPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/internship",
            name: "Internship — DevSyndicate",
            description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Internship", path: "/internship" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Internship"
        title={internship.heading}
        intro={internship.intro}
      />

      {/* Tracks — what a student can apply for. */}
      <section aria-labelledby="tracks-heading" className="section-y-sm">
        <div className="container-page">
          <h2 id="tracks-heading" className="sr-only">
            Internship tracks
          </h2>
          <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {internship.tracks.map((track, i) => (
              <Bloom
                key={track.name}
                from={(["tl", "t", "t", "tr"] as const)[i % 4]}
                className="p-6"
              >
                <h3 className="font-medium tracking-tight">{track.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.7] text-muted-foreground">
                  {track.body}
                </p>
              </Bloom>
            ))}
          </Reveal>
        </div>
      </section>

      {/* The application. Anchored so every "Apply" link on the site lands
          directly on the form rather than the top of the page. */}
      <section
        id="apply"
        aria-labelledby="apply-heading"
        className="section-y-sm pb-24"
        style={{ scrollMarginTop: "5.5rem" }}
      >
        <div className="container-page grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6">
          <Reveal>
            <Bloom from="tl" soft={false} className="p-7 sm:p-10">
              <h2 id="apply-heading" className="mb-6 text-2xl font-medium tracking-tight">
                Apply now
              </h2>
              <InternshipForm />
            </Bloom>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-3 lg:sticky lg:top-28">
            <Bloom from="tr" className="p-6">
              <h2 className="font-medium tracking-tight">How selection works</h2>
              <ol className="mt-4 flex flex-col gap-4">
                {internship.steps.map((step, i) => (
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
                href={`mailto:${site.email}?subject=${encodeURIComponent("Internship enquiry")}`}
                className="mt-1.5 inline-block text-[0.9375rem] text-primary underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                {site.email}
              </a>
            </Bloom>
          </Reveal>
        </div>
      </section>
    </>
  );
}
