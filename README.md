# GE Studio — landningssida

Landningssida med väntelista för GE Studio: hemsidor med bokningssystem
inbyggt, för svenska tjänsteföretag.

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Supabase

---

## Kom igång

```bash
npm install
npm run dev
```

Sidan ligger på http://localhost:3000.

Utan Supabase-nycklar fungerar formuläret ändå i utvecklingsläge — anmälningar
skrivs då till `.waitlist-local.jsonl` i projektroten så att du kan testa flödet.
I produktion returnerar API:t istället ett fel om nycklarna saknas, så att en
riktig anmälan aldrig försvinner tyst.

## Koppla in väntelistan

1. Skapa ett projekt på [supabase.com](https://supabase.com) (gratisnivån räcker).
   Välj en region inom EU.
2. Öppna **SQL Editor → New query**, klistra in innehållet i
   [`supabase/schema.sql`](supabase/schema.sql) och kör det.
3. Gå till **Project Settings → API** och kopiera `Project URL` och
   `service_role`-nyckeln.
4. Skapa `.env.local` (utgå från `.env.example`):

   ```bash
   SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
   ```

5. Lägg in samma två variabler i Vercel under **Settings → Environment
   Variables** innan du deployar.

Anmälningarna syns sedan i Supabase under **Table Editor → waitlist**, och kan
exporteras som CSV därifrån.

> `service_role`-nyckeln går förbi all radsäkerhet. Den läses bara i
> `src/lib/supabase.ts`, som är märkt `server-only` — importeras den av misstag
> i en klientkomponent blir det ett byggfel istället för en läckt nyckel.

## Ändra texter

All copy ligger i **[`src/content/site.ts`](src/content/site.ts)** — rubriker,
priser, FAQ, formulärtexter, footer. Du kan ändra hela sajtens innehåll där
utan att röra en enda komponent.

Priserna i `pricing.tiers` är riktpriser och bör stämmas av mot vad du faktiskt
tänker ta betalt innan lansering.

## Struktur

```
src/
  app/
    layout.tsx              Fonter, metadata, JSON-LD (Organization + FAQPage)
    page.tsx                Landningssidan
    opengraph-image.tsx     Delningsbild, genereras vid request
    sitemap.ts / robots.ts
    api/waitlist/route.ts   Tar emot anmälan, skriver till Supabase
    integritetspolicy/      GDPR-sida
    villkor/                Villkor för väntelistan
  components/               Sektioner och UI-primitiver
  content/site.ts           All redigerbar text
  lib/                      Supabase-klient och rate limiting
supabase/schema.sql         Tabell, unikt index och RLS
```

## Kommandon

| Kommando | Gör |
| --- | --- |
| `npm run dev` | Utvecklingsserver |
| `npm run build` | Produktionsbygge |
| `npm run start` | Kör produktionsbygget lokalt |
| `npm run typecheck` | TypeScript utan att bygga |

## Deploy

Importera repot i Vercel, lägg in de två miljövariablerna och deploya.
Inga andra inställningar behövs.

## Noterat

- **Rate limiting** i `src/lib/rate-limit.ts` ligger i minnet, vilket på
  serverless betyder per instans. Det stoppar slarvig spam; det unika indexet på
  `lower(email)` är det som faktiskt garanterar en rad per adress. Byt till
  Upstash Redis om volymen någon gång motiverar det.
- **Rörelse** respekterar `prefers-reduced-motion` rakt igenom.
- **FAQ** använder `<details>`, så den fungerar innan JavaScript laddat.
