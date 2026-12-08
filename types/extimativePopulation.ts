export type EstimatedPopulation = {
  id: string;
  variavel: string;
  unidade: string;
  resultados: {
    classificacoes: unknown[];
    series: SeriesType[];
  }[];
};

type SeriesType = {
  localidade: {
    id: string;
    nivel: {
      id: string;
      nome: string;
    };
    nome: string;
  };
  serie: Record<string, string>;
};