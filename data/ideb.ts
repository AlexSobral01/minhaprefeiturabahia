
export type IdebResultType = {
  year: number;
  score: number;
};

export type IdebDataType = {
  municipalityId: number;
  initialYears: IdebResultType[];
  finalYears: IdebResultType[];
};

export const idebData: IdebDataType[] = [
  {
    municipalityId: 1, // Jacaraci
    initialYears: [
      { year: 2023, score: 7.3 },
      { year: 2025, score: 7.5 },
    ],
    finalYears: [
      { year: 2023, score: 5.5 },
      { year: 2025, score: 6.0 },
    ],
  },
  {
    municipalityId: 2,
    initialYears: [],
    finalYears: [],
  },
  {
    municipalityId: 3,
    initialYears: [],
    finalYears: [],
  },
  {
    municipalityId: 4,
    initialYears: [],
    finalYears: [],
  },
  {
    municipalityId: 5,
    initialYears: [],
    finalYears: [],
  },
];
