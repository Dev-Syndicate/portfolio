import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { site } from "@/lib/content";
import { pageMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";

const description =
  "What information the Android game JustGrow uses, why, and what you can do about it.";

export const metadata = pageMetadata({
  title: "JustGrow Privacy Policy",
  description,
  path: "/justgrow/privacy",
});

/* Covers the JustGrow game only; the website's own policy is at /privacy.
   Update this and the date if the game starts using information in a new way. */
const body = `
_Last updated: 28 December 2026_

This privacy policy is for the Android game JustGrow (com.justgrow.game), made by ${site.name}. It says what information the game uses, why, and what you can do about it.

## In short

- You can play without an account.
- Your game progress is saved on your phone.
- If you sign in to Google Play Games, Google gets your best age for the leaderboard.
- The game shows ads from Google AdMob, and AdMob collects some information to do that.
- ${site.name} has no game server of its own and does not sell your information.

## Saved on your phone

The game saves your coins, costumes, album, missions, daily gifts, best lives (age, time, coins and date) and sound setting. We do not receive this information. If you tap Share, the game makes a picture of your result, and you choose where to send it.

## Google Play Games

Signing in is optional. If you are signed in, the game sends your best age to Google Play Games, so it can appear on the leaderboard with your Play Games name and picture. Other players may see them, depending on your Play Games privacy settings. We can see leaderboard results in Google's tools. The game does not ask for your email address or contacts.

## Ads

Ads are shown by Google AdMob. According to Google, its ads software automatically collects and shares:

- your IP address, which can be used to estimate your general location
- how you use the app and its ads, such as opening the app, taps and video views
- technical information, such as crash logs and performance
- device and account identifiers, such as the Android advertising ID

Google uses this for advertising, analytics and to prevent fraud. Where the law requires it, the game asks for your consent before it shows personalised ads.

You can reset or delete your advertising ID in your phone's settings, usually under Google, then Ads. You will still see ads, but they may be less relevant to you.

Read more: [How Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites) and [Google's Privacy Policy](https://policies.google.com/privacy).

## Who gets information

Only Google, for Play Games and AdMob as described above, and the companies that Google works with to show ads. We may also have to share information if the law requires it.

## Security

Google says the information its ads software collects is encrypted while it is sent. Your saved progress is kept in the game's private storage on your phone.

## Keeping and deleting information

- **On your phone:** it stays until you clear the game's data or uninstall the game.
- **Play Games:** you can delete your JustGrow data in the settings of your Google Play Games profile.
- **Ads:** Google keeps this information as described in its own privacy policy.
- **Emails to us:** we keep them only as long as we need to answer you, or as the law requires. You can ask us to delete them.

## Children

JustGrow is not directed at children under 13, and we do not knowingly collect their personal information. If you think a child has given us information, write to us and we will delete what we hold.

## Your rights

Depending on where you live, you may have the right to see, correct or delete your information, or to withdraw your consent. Write to us and we will help.

## Changes

If the game starts using information in a new way, we will update this page and the date at the top.

## Contact

${site.name}: [${site.email}](mailto:${site.email})
`;

export default function JustGrowPrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/justgrow/privacy",
            name: `JustGrow Privacy Policy | ${site.name}`,
            description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "JustGrow Privacy Policy", path: "/justgrow/privacy" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Legal"
        title="JustGrow Privacy Policy"
        intro={description}
      />
      <div className="container-page section-y-sm pb-24">
        <div className="prose-blog max-w-[68ch]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
        </div>
      </div>
    </>
  );
}
