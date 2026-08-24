/**
 * All redigerbar text för sajten bor här.
 * Ändra copy utan att röra en enda komponent.
 */

export const site = {
  name: "GE Studio",
  domain: "gestudio.se",
  url: "https://gestudio.se",
  tagline: "Hemsidan som bokar åt dig.",
  description:
    "GE Studio bygger hemsidor med bokningssystem inbyggt åt svenska tjänsteföretag. AI gör grovjobbet, en människa finslipar. Klart på en vecka.",
  email: "hej@gestudio.se",
  launch: "Lansering våren 2027",
} as const;

export const nav = {
  links: [
    { label: "Problemet", href: "#problemet" },
    { label: "Vad du får", href: "#funktioner" },
    { label: "Så funkar det", href: "#process" },
    { label: "Pris", href: "#pris" },
    { label: "Frågor", href: "#faq" },
  ],
  cta: "Gå med i väntelistan",
} as const;

export const hero = {
  eyebrow: "Väntelistan är öppen",
  headlineLead: "Hemsidan som",
  headlineAccent: "bokar",
  headlineTail: "åt dig.",
  body:
    "De flesta hemsidor är broschyrer. Fina att titta på, men de fyller inga tider. Vi bygger hemsidor med bokningssystem inbyggt — AI gör grovjobbet, en människa finslipar. Från första samtal till live på en vecka.",
  primaryCta: "Gå med i väntelistan",
  secondaryCta: "Se hur det funkar",
  reassurance: "Gratis att gå med. Ingen bindning, inget säljsamtal.",
  widget: {
    label: "Boka tid",
    business: "Salong Nord",
    service: "Klippning & styling",
    duration: "45 min",
    price: "690 kr",
    month: "Mars",
    days: ["Mån", "Tis", "Ons", "Tors", "Fre"],
    dates: ["11", "12", "13", "14", "15"],
    activeDate: "13",
    slots: ["09:00", "10:30", "13:00", "14:30", "16:00"],
    takenSlots: ["10:30", "16:00"],
    activeSlot: "13:00",
    confirm: "Bekräfta bokning",
  },
} as const;

export const audience = {
  label: "Byggt för",
  items: [
    "Salonger",
    "Kliniker",
    "Hantverkare",
    "PT & träning",
    "Restauranger",
    "Konsulter",
  ],
} as const;

export const problem = {
  eyebrow: "Problemet",
  heading: "Din hemsida ser fin ut. Den bokar bara ingenting.",
  body:
    "Bokningen ligger nästan alltid någon annanstans — i en separat tjänst, i DM, eller i telefonen som ringer när du står mitt i ett jobb. Varje extra steg mellan intresse och bokad tid kostar dig kunder.",
  before: {
    label: "Som det ser ut idag",
    items: [
      "Hemsidan säger «ring oss» — kunden ringer inte",
      "Bokningen ligger i en separat tjänst med annan design",
      "Tider bokas i DM, sms och telefon om vartannat",
      "Ingen vet vilken kanal som faktiskt ger jobb",
      "Att ändra en text kräver en utvecklare",
    ],
  },
  after: {
    label: "Med GE Studio",
    items: [
      "Kunden bokar direkt på sidan, på under en minut",
      "Bokning och hemsida är samma sak — samma känsla hela vägen",
      "Alla tider hamnar i en kalender, automatiskt",
      "Du ser vad som ger bokningar och vad som inte gör det",
      "Du ändrar texter och tider själv, när du vill",
    ],
  },
} as const;

export const features = {
  eyebrow: "Vad du får",
  heading: "Allt som behövs för att gå från besök till bokad tid.",
  items: [
    {
      title: "Bokning inbyggd i sidan",
      body:
        "Ingen omdirigering till en extern tjänst. Kunden väljer tjänst, tid och bekräftar utan att lämna din hemsida. Automatisk bekräftelse via e-post och sms.",
      size: "wide",
      icon: "calendar",
    },
    {
      title: "Live på en vecka",
      body:
        "AI bygger strukturen, vi finslipar detaljerna. Du får ett riktigt hantverk på den tid ett offertmöte brukar ta.",
      size: "tall",
      icon: "bolt",
    },
    {
      title: "Din kalender, dina regler",
      body:
        "Öppettider, personal, pauser, olika längd på olika tjänster. Synkas mot Google Calendar så du aldrig dubbelbokas.",
      size: "normal",
      icon: "sliders",
    },
    {
      title: "Betalning & depositioner",
      body:
        "Ta betalt direkt eller kräv en deposition vid bokning. Färre no-shows, mindre administration.",
      size: "normal",
      icon: "card",
    },
    {
      title: "Byggd för att hittas",
      body:
        "Snabb, teknisk SEO på plats från dag ett, och strukturerad data så att både Google och AI-assistenter kan läsa och rekommendera dig.",
      size: "wide",
      icon: "search",
    },
    {
      title: "Du äger allt",
      body:
        "Domän, innehåll, kunddata och kod. Ingen inlåsning, ingen plattform som höjer priset när du vuxit.",
      size: "normal",
      icon: "key",
    },
  ],
} as const;

export const process = {
  eyebrow: "Så funkar det",
  heading: "Tre steg. Ungefär en vecka.",
  steps: [
    {
      n: "01",
      title: "Ett samtal på 20 minuter",
      body:
        "Vi går igenom vad du erbjuder, hur du tar betalt och hur din kalender fungerar idag. Inget säljsnack — vi behöver bara veta hur verksamheten faktiskt rullar.",
      meta: "Dag 1",
    },
    {
      n: "02",
      title: "Vi bygger, du tittar på",
      body:
        "Du får en länk samma vecka och ser sidan växa fram. Säg till om något känns fel så ändrar vi det direkt — inga ändringsrundor att spara ihop till.",
      meta: "Dag 2–6",
    },
    {
      n: "03",
      title: "Live, med kalendern kopplad",
      body:
        "Vi kopplar domän, kalender och betalning, och går igenom hur du sköter sidan själv. Sedan tar din första bokning in sig av sig själv.",
      meta: "Dag 7",
    },
  ],
} as const;

export const pricing = {
  eyebrow: "Pris",
  heading: "Ett fast pris, sagt i förväg.",
  body:
    "Inga timdebiteringar och inga överraskningar på slutfakturan. Väntelistan ger 20 % rabatt på de första tjugo projekten.",
  note: "Priser exkl. moms. Drift och hosting tillkommer med 249 kr/mån.",
  tiers: [
    {
      name: "Start",
      price: "12 900",
      unit: "kr",
      pitch: "En sida som gör jobbet.",
      features: [
        "One-page hemsida, skräddarsydd design",
        "Kontaktformulär och karta",
        "Teknisk SEO och Google Business",
        "Live på 5 arbetsdagar",
      ],
      cta: "Gå med i väntelistan",
      featured: false,
    },
    {
      name: "Bokning",
      price: "24 900",
      unit: "kr",
      pitch: "Hemsida plus bokningssystem.",
      features: [
        "Allt i Start, plus:",
        "Bokningssystem inbyggt i sidan",
        "Kalendersynk och automatiska påminnelser",
        "Betalning och depositioner via Stripe eller Swish",
        "Upp till 5 undersidor",
      ],
      cta: "Gå med i väntelistan",
      featured: true,
      badge: "Populärast",
    },
    {
      name: "Studio",
      price: "Offert",
      unit: "",
      pitch: "Flera platser eller något eget.",
      features: [
        "Allt i Bokning, plus:",
        "Flera platser, team eller språk",
        "Egen integration mot ert system",
        "Löpande utveckling och support",
      ],
      cta: "Prata med oss",
      featured: false,
    },
  ],
} as const;

export const faq = {
  eyebrow: "Frågor",
  heading: "Det du förmodligen undrar.",
  items: [
    {
      q: "Vad menar ni med att sidan är byggd med AI?",
      a: "AI gör grovjobbet — struktur, första utkast på texter, kodställningen. Det är därför det går på dagar istället för månader. Sedan går en människa igenom allt: design, ton, detaljer och tester. Du får aldrig något som gått rakt från en maskin till din domän.",
    },
    {
      q: "Behöver jag redan ha ett bokningssystem?",
      a: "Nej. Bokningen ingår och byggs in i sidan. Har du redan ett system du gillar kopplar vi in det istället — vi tvingar dig inte att byta.",
    },
    {
      q: "Kan jag ändra texter och priser själv efteråt?",
      a: "Ja. All text ligger i ett enkelt gränssnitt som du får en genomgång av vid överlämningen. Ändra priser, öppettider och tjänster utan att höra av dig till oss.",
    },
    {
      q: "Vad händer om jag vill lämna?",
      a: "Du tar med dig allt. Domänen står i ditt namn, koden är din och kunddatan exporteras när du vill. Ingen bindningstid på driften.",
    },
    {
      q: "Hur hanteras kunduppgifter och GDPR?",
      a: "All bokningsdata lagras inom EU. Vi sätter upp personuppgiftsbiträdesavtal, cookie-hantering och rensningsrutiner som en del av bygget.",
    },
    {
      q: "Vad innebär det att gå med i väntelistan?",
      a: "Du får ett mejl när vi öppnar, och först i kön till de rabatterade platserna. Inget betalningskrav, ingen bindning, och vi ringer dig inte oombedd.",
    },
  ],
} as const;

export const waitlist = {
  eyebrow: "Väntelista",
  heading: "Först i kön när vi öppnar.",
  body:
    "Vi tar in tjugo projekt till att börja med, till 20 % rabatt. Lämna din mejl så hör vi av oss innan vi går ut brett — inget säljsamtal, bara ett mejl när det är dags.",
  fields: {
    email: "E-post",
    emailPlaceholder: "du@företaget.se",
    company: "Företag",
    companyPlaceholder: "Valfritt",
    business: "Bransch",
    businessPlaceholder: "Välj bransch",
  },
  businessOptions: [
    "Salong & skönhet",
    "Klinik & vård",
    "Hantverk & bygg",
    "Träning & hälsa",
    "Restaurang & café",
    "Konsult & tjänster",
    "Annat",
  ],
  submit: "Gå med i väntelistan",
  submitting: "Skickar …",
  successHeading: "Du är med.",
  successBody:
    "Vi hör av oss till dig innan vi öppnar för alla. Under tiden behöver du inte göra någonting.",
  reassurance:
    "Vi mejlar när vi öppnar och inget annat. Ingen spam, ingen vidareförsäljning av din adress.",
  errors: {
    email: "Skriv en giltig e-postadress.",
    generic: "Något gick fel. Försök igen om en stund.",
    rate: "För många försök just nu. Vänta en minut och prova igen.",
    duplicate: "Du står redan på listan. Vi hör av oss.",
  },
} as const;

export const footer = {
  blurb: "Hemsidor med bokning inbyggt, för svenska tjänsteföretag.",
  columns: [
    {
      title: "Sajten",
      links: [
        { label: "Problemet", href: "#problemet" },
        { label: "Vad du får", href: "#funktioner" },
        { label: "Så funkar det", href: "#process" },
        { label: "Pris", href: "#pris" },
      ],
    },
    {
      title: "Kontakt",
      links: [
        { label: "hej@gestudio.se", href: "mailto:hej@gestudio.se" },
        { label: "Väntelista", href: "#vantelista" },
      ],
    },
  ],
  legal: [
    { label: "Integritetspolicy", href: "/integritetspolicy" },
    { label: "Villkor", href: "/villkor" },
  ],
} as const;
