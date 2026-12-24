import { createServerFn } from "@tanstack/react-start";
import { getDB } from "@/integrations/d1/client";
import { bornThisWeek, toBirthday, weekDays, type Birthday, type BirthdayRow } from "@/lib/birthdays";

async function readBirthdays(): Promise<Birthday[]> {
  const { results } = await getDB()
    .prepare("SELECT slug, name, born, died, short, short_en, short_no, short_sv, short_de, short_pl FROM artists WHERE born IS NOT NULL ORDER BY name")
    .all<BirthdayRow>();
  return results.map(toBirthday).filter((b) => b !== null).sort((a, b) => a.day - b.day);
}

export const fetchBornThisWeek = createServerFn({ method: "GET" }).handler(async () => {
  const days = weekDays(new Date());
  return { from: days[0], to: days[6], ...bornThisWeek(await readBirthdays(), days) };
});

export const fetchBornInMonth = createServerFn({ method: "GET" })
  .inputValidator((d: { month: number }) => d)
  .handler(async ({ data }) => (await readBirthdays()).filter((b) => b.month === data.month));
