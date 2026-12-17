
import { getSidraData } from "./sidra";

export async function getPopulationByYear({
  municipalityCode,
  year,
}: {
  municipalityCode: number;
  year: number;
}): Promise<number | null> {
  const data = await getSidraData(
    6579,
    String(year),
    9324,
    String(municipalityCode)
  );

  const population =
    data?.[0]?.resultados?.[0]?.series?.[0]?.serie?.[String(year)];

  if (!population) return null;

  const value = Number(population);

  return Number.isFinite(value) ? value : null;
}
