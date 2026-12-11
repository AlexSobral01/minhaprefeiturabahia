import { cacheLife } from "next/cache";

export async function getMunicipality(code: string) {
  "use cache";

  cacheLife("days");

  const response = await fetch(
    `https://servicodados.ibge.gov.br/api/v1/localidades/municipios/${code}`
  );

  if (!response.ok) {
  const error = await response.text();

  console.error("SIDRA ERROR:", {
    status: response.status,
    statusText: response.statusText,
    url: URL.toString(),
    response: error.slice(0, 500),
  });

  throw new Error(`SIDRA HTTP ${response.status}`);
}

  return response.json();
}
