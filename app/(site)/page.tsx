import { Hero } from "@/components/sections/hero";
import { Values } from "@/components/sections/values";
import { ServicesOverview } from "@/components/sections/services-overview";
import { TechnologyStrip } from "@/components/sections/technology-strip";
import { ProcessStrip } from "@/components/sections/process-strip";
import { InternshipCta } from "@/components/sections/internship-cta";
import { ContactCta } from "@/components/sections/contact-cta";
import { StudentPromo } from "@/components/sections/student-promo";

/* ---------------------------------------------------------------------------
   Home follows the reference's narrative order, which is a deliberate
   alternation of composition rather than a stack of similar bands:

     Hero            centred, lit from below      — the claim
     Values          asymmetric split, cross-lit  — why us
     Services        centred head + bento grid    — what we build
     Technology      centred, constellation field — what we build it with
     Process         pinned horizontal pipeline   — how it runs
     Internship      asymmetric split, lit panel  — join us (students)
     Close           one lit panel                — the ask

   The FAQ used to sit between Process and Close, answering objections. It was
   removed rather than moved: Process now pins and takes the scroll for a full
   screen, so an accordion of six collapsed rows immediately afterwards asked
   the reader to work through a second interactive block before they were
   allowed to reach the ask.

   No two adjacent sections share a shape. That alternation is what stops a
   long dark page reading as one undifferentiated scroll, and it is the thing
   the reference does most consistently.

   Every section owns its own light. There is no page-wide animated background
   underneath them any more — depth comes from each panel being lit from a
   direction that section chose.
   --------------------------------------------------------------------------- */
export default function Home() {
  return (
    <>
      <Hero />
      <Values />
      <ServicesOverview />
      <TechnologyStrip />
      <ProcessStrip />
      <InternshipCta />
      <ContactCta />
      {/* Seasonal, first-visit only — see `studentProjects.promo`. */}
      <StudentPromo />
    </>
  );
}
