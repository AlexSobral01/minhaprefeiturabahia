
import { cacheLife } from "next/cache";

const SIDRA_API = "https://servicodados.ibge.gov.br/api/v3/agregados";

export async function getSidraData(
  table: number,
  period: string,
  variable: number,
  municipalityCode: string
) {
  "use cache";

  cacheLife("days");

  const url = new URL(
    `${SIDRA_API}/${table}/periodos/${period}/variaveis/${variable}`
  );

  url.searchParams.set(
    "localidades",
    `N6[${municipalityCode}]`
  );

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch SIDRA data");
  }

  return response.json();
}
