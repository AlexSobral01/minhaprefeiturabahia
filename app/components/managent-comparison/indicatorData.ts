
import { IndicatorType } from "./indicatorType";
import { idebData } from "@/data/ideb";
import { apsData } from "@/data/health/apsData";
import { waterQualityData } from "@/data/waterQualityData";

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
      description: "Cobertura potencial da Atenção Primária à Saúde.",
      source: "SAPS",
      icon: "Ecg_Heart",
      color: "text-red-700",
      iconBackground: "bg-red-100",
      previousValue: formatScore(previous),
      currentValue: formatScore(current),
      metric: "Cobertura potencial da APS",
      change: `${difference > 0 ? "+" : ""}${formatScore(difference)}`,
      changeLabel: "pontos",
      previousBar: Math.round((previous / maxRate) * 100),
      currentBar: Math.round((current / maxRate) * 100),
      barColor: "bg-red-700",
      increaseIsPositive: true,
    });
  }

    // SANITATION
  const waterData = Object.values(waterQualityData)
    .flat()
    .filter((item) => item.municipalityCode === municipalityCode);

  const previousWaterData = waterData.filter(
    (item) => item.year >= 2021 && item.year <= 2024,
  );

  const currentWaterData = waterData.filter(
    (item) => item.year >= 2025 && item.year <= 2028,
  );

  const calculateApprovalRate = (
    data: typeof waterData,
  ) => {
    const completeSamples = data.reduce(
      (total, item) => total + item.completeSamples,
      0,
    );

    const approvedSamples = data.reduce(
      (total, item) => total + item.approvedSamples,
      0,
    );

    if (completeSamples === 0) return null;

    return (approvedSamples / completeSamples) * 100;
  };

  const previousWater = calculateApprovalRate(previousWaterData);
  const currentWater = calculateApprovalRate(currentWaterData);

if (previousWater !== null || currentWater !== null) {
  const difference =
    previousWater !== null && currentWater !== null
      ? currentWater - previousWater
      : null;

  const maxRate = Math.max(
    previousWater ?? 0,
    currentWater ?? 0,
  );

  indicators.push({
    title: "Saneamento Básico",
    description: "Qualidade da água nas amostras coletadas.",
    source: "SISAGUA",
    icon: "water_drop",
    color: "text-green-700",
    iconBackground: "bg-green-100",
    previousValue:
      previousWater !== null
        ? `${formatScore(previousWater)}%`
        : "Indisponível",
    currentValue:
      currentWater !== null
        ? `${formatScore(currentWater)}%`
        : "-",
    metric: "Amostras dentro dos limites analisados",
    change:
      difference !== null
        ? `${difference > 0 ? " +" : ""}${formatScore(difference)}%`
        : "",
    changeLabel: difference !== null ? "pontos" : "",
    previousBar:
      previousWater !== null && maxRate > 0
        ? Math.round((previousWater / maxRate) * 100)
        : 0,
    currentBar:
      currentWater !== null && maxRate > 0
        ? Math.round((currentWater / maxRate) * 100)
        : 0,
    barColor: "bg-green-700",
    increaseIsPositive: false,
  });
}

  return indicators;
};

