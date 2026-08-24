import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Villkor",
  description: "Villkor för väntelistan hos GE Studio.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <LegalPage
      eyebrow="Villkor"
      title="Villkor för väntelistan"
      updated="augusti 2026"
      sections={[
        {
          heading: "Vad väntelistan är",
          body: [
            "Att gå med i väntelistan innebär att du får ett mejl när tjänsten öppnar. Det är inte en beställning, det binder dig inte till något och det kostar ingenting.",
          ],
        },
        {
          heading: "Platser och rabatt",
          body: [
            "Vi tar in ett begränsat antal projekt i första omgången, till rabatterat pris. Platserna fördelas i den ordning anmälningarna kommit in, men vi kan inte garantera att alla på listan får en plats i första omgången.",
          ],
        },
        {
          heading: "Priser",
          body: [
            "Priserna som anges på webbplatsen är riktpriser exklusive moms och gäller ett normalt projekt inom respektive paket. Slutligt pris bekräftas alltid i en offert innan arbetet påbörjas. Vi kan komma att justera riktpriserna innan lansering.",
          ],
        },
        {
          heading: "Avanmälan",
          body: [
            `Du kan lämna listan när som helst via länken i våra utskick eller genom att mejla ${site.email}. Vi raderar då dina uppgifter.`,
          ],
        },
        {
          heading: "Ändringar",
          body: [
            "Vi kan uppdatera de här villkoren. Den version som ligger på sidan är den som gäller, och datumet högst upp visar när den senast ändrades.",
          ],
        },
      ]}
    />
  );
}
