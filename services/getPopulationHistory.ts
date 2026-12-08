import { cacheLife } from "next/cache";

export async function getPopulationHistory(code: string) {
  "use cache";
  cacheLife("days");

  const url = new URL(
    `https://apisidra.ibge.gov.br/values/t/202/n6/${code}/v/93/p/1991,2000,2010,2022/c2/0/c1/0`
  );

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch population history");
  }

  return response.json();
}

export async function getPopulationCensus2022(code: string) {
  "use cache";
  cacheLife("days");

  const url = new URL(
    `https://apisidra.ibge.gov.br/values/t/4709/n6/${code}/v/93/p/2022`
  );

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch 2022 population census");
  }

  return response.json();
}