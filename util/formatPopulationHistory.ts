import { PopulationHistoryType } from "@/types/populationHistoryType";

export function formatPopulationHistory(
  history: PopulationHistoryType[],
  census2022: PopulationHistoryType[]
) {
  const previousCensuses = history.slice(1);
  const census2022Data = census2022.slice(1);

  return [...previousCensuses, ...census2022Data]
    .map((item) => ({
      year: item.D3N,
      population: Number(item.V),
    }))
    .sort((a, b) => Number(a.year) - Number(b.year));
}