
import { IndicatorType } from "./indicatorType";
import { idebData } from "@/data/ideb";
import { getManagementMortality } from "@/services/health/mortality";

export const getIndicators = async (
  municipalityId: number,
  municipalityCode: string,
): Promise<IndicatorType[]> => {
  const indicators: IndicatorType[] = [];

  const formatScore = (value: number) =>
    value.toFixed(2).replace(".", ",");

  // EDUCACTION
  const municipality = idebData.find(
    (item) => item.municipalityId === municipalityId,
  );

  if (
    municipality &&
    municipality.previousManagement !== 0 &&
    municipality.currentManagement !== 0
  ) {
    const previous = municipality.previousManagement;
    const current = municipality.currentManagement;
    const difference = current - previous;

    indicators.push({
      title: "Educação",
      description: "Média dos resultados oficiais do IDEB da rede municipal.",
      source: "INEP",
      icon: "school",
      color: "text-blue-700",
      iconBackground: "bg-blue-100",
      previousValue: formatScore(previous),
      currentValue: formatScore(current),
      metric: "Média dos resultados do IDEB",
      change: `${difference > 0 ? "+" : ""}${formatScore(difference)}`,
      changeLabel: "pontos",
      previousBar: Math.round(previous * 10),
      currentBar: Math.round(current * 10),
      barColor: "bg-blue-600",
      increaseIsPositive: true,
    });
  }

  // HEALTH
  const [previousHealth, currentHealth] = await Promise.all([
    getManagementMortality(municipalityCode, 2021, 2024),
    getManagementMortality(municipalityCode, 2025, 2028),
  ]);

  if (
    previousHealth.rate !== null &&
    currentHealth.rate !== null
  ) {
    const previous = previousHealth.rate;
    const current = currentHealth.rate;
    const difference = current - previous;
    const maxRate = Math.max(previous, current);

    indicators.push({
      title: "Saúde",
      description: "Comparação da taxa de mortalidade entre as gestões.",
      source: "DATASUS",
      icon: "Ecg_Heart",
      color: "text-red-700",
      iconBackground: "bg-red-100",
      previousValue: formatScore(previous),
      currentValue: formatScore(current),
      metric: "Taxa de mortalidade por 100 mil habitantes",
      change: `${difference > 0 ? "+" : ""}${formatScore(difference)}`,
      changeLabel: "por 100 mil hab.",
      previousBar: maxRate > 0
        ? Math.round((previous / maxRate) * 100)
        : 0,
      currentBar: maxRate > 0
        ? Math.round((current / maxRate) * 100)
        : 0,
      barColor: "bg-red-700",
      increaseIsPositive: false,
    });
  }

  return indicators;
};
