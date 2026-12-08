import { cacheLife } from "next/cache";

export async function getMunicipality(code: string) {
  "use cache";

  cacheLife("days");

  const response = await fetch(
    `https://servicodados.ibge.gov.br/api/v1/localidades/municipios/${code}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch municipality");
  }

  return await response.json();
}
