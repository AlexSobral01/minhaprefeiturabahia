import { getPopulationByYear } from "../population/getPopulationByYear";
import { mortalityData } from "../../data/health/mortalityData";

export function getMortalityData(municipalityCode: string) {
  return mortalityData.filter(
    (item) => item.municipalityCode === municipalityCode
  );
}

export function getMortalityRate(
  deaths: number,
  population: number
): number {
  if (population <= 0) return 0;

  return Number(((deaths / population) * 100000).toFixed(2));
}

export async function getManagementMortality(
  municipalityCode: string,
  startYear: number,
  endYear: number
) {
  const data = getMortalityData(municipalityCode).filter(
    (item) => item.year >= startYear && item.year <= endYear
  );

  const dataWithPopulation = await Promise.all(
    data.map(async (item) => {
      const population = await getPopulationByYear({
        municipalityCode: Number(municipalityCode),
        year: item.year,
      });

      return {
        ...item,
        population,
        rate:
          population !== null
            ? getMortalityRate(item.deaths, population)
            : null,
      };
    })
  );

  const validData = dataWithPopulation.filter(
    (item) => item.population !== null
  );

  const totalDeaths = validData.reduce(
    (total, item) => total + item.deaths,
    0
  );

  const totalPopulation = validData.reduce(
    (total, item) => total + item.population!,
    0
  );

  return {
    years: validData.map((item) => item.year),
    totalDeaths,
    rate:
      totalPopulation > 0
        ? getMortalityRate(totalDeaths, totalPopulation)
        : null,
    isPreliminary: validData.some((item) => item.isPreliminary),
    details: dataWithPopulation,
  };
}