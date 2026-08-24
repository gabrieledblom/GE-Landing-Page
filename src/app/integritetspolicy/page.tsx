import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Integritetspolicy",
  description:
    "Så hanterar GE Studio personuppgifter som lämnas via väntelistan på gestudio.se.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <LegalPage
      eyebrow="Integritet"
      title="Integritetspolicy"
      updated="augusti 2026"
      sections={[
        {
          heading: "Vem som är ansvarig",
          body: [
            `${site.name} är personuppgiftsansvarig för de uppgifter som samlas in på den här webbplatsen. Har du frågor om hur vi hanterar dina uppgifter når du oss på ${site.email}.`,
          ],
        },
        {
          heading: "Vad vi samlar in",
          body: [
            "Om du går med i väntelistan sparar vi den e-postadress du anger, samt företagsnamn och bransch om du väljer att fylla i dem. Vi sparar också tidpunkten för anmälan och webbläsarens user agent-sträng, för att kunna skilja riktiga anmälningar från automatiserad spam.",
            "Vi använder inga analys- eller marknadsföringscookies på den här sidan, och vi bäddar inte in spårning från tredje part.",
          ],
        },
        {
          heading: "Varför vi behandlar uppgifterna",
          body: [
            "Vi använder uppgifterna för ett enda syfte: att kontakta dig när tjänsten öppnar. Den rättsliga grunden är berättigat intresse — du har själv bett om att bli kontaktad — och du kan när som helst be oss ta bort dig.",
            "Vi säljer eller delar aldrig din adress vidare.",
          ],
        },
        {
          heading: "Var uppgifterna lagras",
          body: [
            "Anmälningarna lagras hos Supabase i en databas placerad inom EU. Webbplatsen driftas av Vercel. Båda är personuppgiftsbiträden åt oss och behandlar uppgifterna enligt avtal.",
          ],
        },
        {
          heading: "Hur länge vi sparar dem",
          body: [
            "Uppgifterna sparas tills tjänsten lanserats och du fått besked, eller tills du ber oss radera dem — det som inträffar först. Därefter raderas de inom 30 dagar.",
          ],
        },
        {
          heading: "Dina rättigheter",
          body: [
            `Du har rätt att få veta vilka uppgifter vi har om dig, att få dem rättade eller raderade, och att invända mot behandlingen. Mejla ${site.email} så hanterar vi det inom 30 dagar.`,
            "Om du tycker att vi hanterar dina uppgifter fel har du rätt att klaga hos Integritetsskyddsmyndigheten (IMY).",
          ],
        },
      ]}
    />
  );
}
