import { z } from "astro/zod";
import data from "../data/aree-sosta.json";
const s = z.string().trim().min(1),
  b = z.boolean().nullable();
export const schema = z.object({
  id: s,
  slug: s.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  nome: s,
  regione: s,
  provincia: s.regex(/^[A-Z]{2}$/),
  comune: s,
  indirizzo: s,
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  categoria: z.enum([
    "area-sosta",
    "parcheggio-sicuro",
    "agricampeggio",
    "parcheggio",
    "campeggio",
  ]),
  servizi: z.object({
    scarico: b.optional(),
    acqua: b.optional(),
    acque_grigie: b,
    acque_nere: b,
    elettricita: b,
    docce: b,
    bagni: b,
    illuminazione: b,
    fondo: z
      .enum(["asfalto", "autobloccanti", "ghiaia", "erba", "misto"])
      .nullable(),
  }),
  apertura: z.object({
    tipo: z.enum(["annuale", "stagionale"]).nullable(),
    invernale: b,
    da_confermare: z.boolean().optional(),
    note: z.string(),
  }),
  prezzo_notte_medio: s,
  osm: s.regex(/^(node|way|relation)\/\d+$/).optional(),
  guida: z.enum(["inverno", "regole", "checklist"]).optional(),
  dintorni: s,
  posizione: s.optional(),
  accesso: s.optional(),
  pendenza: s.optional(),
  lunghezza_consigliata: s.optional(),
  punti_interesse: z.array(s),
  last_verified: z.iso.date().nullable(),
  descrizione_breve: s,

  image: z.string().optional(),
  imageAlt: z.string().optional(),
  foto: s.optional(),
});
export type Area = z.infer<typeof schema>;
export const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export const areas = z
  .array(schema)
  .refine(
    (rows) =>
      ["id", "slug"].every(
        (k) =>
          new Set(rows.map((a) => a[k as "id" | "slug"])).size === rows.length,
      ),
    "ID o slug duplicato",
  )
  .parse(data);
export const regions = [...new Set(areas.map((a) => a.regione))].sort();
export const categories = {
  parcheggio: "Parcheggio",
  campeggio: "Campeggio",
  "area-sosta": "Area sosta",
  "parcheggio-sicuro": "Parcheggio sicuro",
  agricampeggio: "Agricampeggio",
};

export function verificationSummary(list: Area[]) {
  const dates = list
    .flatMap((a) => (a.last_verified ? [a.last_verified] : []))
    .sort();
  return {
    count:
      dates.length === 1
        ? "1 area verificata"
        : dates.length + " aree verificate",
    latest: dates.at(-1),
  };
}
