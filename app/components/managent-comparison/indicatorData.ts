
import { IndicatorType } from "./indicatorType";
import { idebData } from "@/data/ideb";
import { apsData } from "@/data/health/apsData";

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
  const healthData = Object.values(apsData)
    .flat()
    .filter((item) => item.municipalityCode === municipalityCode);

  const previousData = healthData.filter(
    (item) => item.year >= 2021 && item.year <= 2024,
  );

  const currentData = healthData.filter(
    (item) => item.year >= 2025 && item.year <= 2028,
  );

  const calculateAverage = (
    data: typeof healthData,
  ) => {
    const totalMonths = data.reduce(
      (total, item) => total + (item.year === 2026 ? 9 : 12),
      0,
    );

    if (totalMonths === 0) return null;

    const totalCoverage = data.reduce(
      (total, item) =>
        total + item.coverage * (item.year === 2026 ? 9 : 12),
      0,
    );

    return totalCoverage / totalMonths;
  };

  const previous = calculateAverage(previousData);
  const current = calculateAverage(currentData);

  if (previous !== null && current !== null) {
    const difference = current - previous;
    const maxRate = Math.max(previous, current);

    indicators.push({
      title: "Saúde",
      description: "Comparação da cobertura potencial da Atenção Primária à Saúde entre as gestões.",
      source: "SAPS",
      icon: "Ecg_Heart",
      color: "text-red-700",
      iconBackground: "bg-red-100",
      previousValue: formatScore(previous),
      currentValue: formatScore(current),
      metric: "Cobertura potencial da APS",
      change: `${difference > 0 ? "+" : ""}${formatScore(difference)}`,
      changeLabel: "pontos percentuais",
      previousBar: Math.round((previous / maxRate) * 100),
      currentBar: Math.round((current / maxRate) * 100),
      barColor: "bg-red-700",
      increaseIsPositive: true,
    });
  }

  return indicators;
};
