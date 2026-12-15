
import { Indicator } from "./governanmentType";
import { idebData } from "@/data/ideb";

export const getIndicators = (
  municipalityId: number,
): Indicator[] => {
  const municipality = idebData.find(
    (item) => item.municipalityId === municipalityId,
  );

  if (!municipality) return [];

  const previous = municipality.previousManagement;
  const current = municipality.currentManagement;

  if (previous === 0 || current === 0) return [];

  const difference = current - previous;

  const formatScore = (value: number) =>
    value.toFixed(2).replace(".", ",");

  return [
    {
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
    },
  ];
};
