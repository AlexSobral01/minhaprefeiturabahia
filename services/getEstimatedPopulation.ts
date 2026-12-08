
import { getSidraData } from "./sidra";

export async function getEstimatedPopulation(code: string) {
  return getSidraData(
    6579,
    "last 1",
    9324,
    code
  );
}
