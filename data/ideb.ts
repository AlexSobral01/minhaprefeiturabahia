

export type IdebDataType = {
  municipalityId: number;
  municipalityName: string;
  previousManagement: number;
  currentManagement: number;
};

export const idebData: IdebDataType[] = [
  {
    municipalityId: 1,
    municipalityName: "Jacarací",
    previousManagement: 6.58,
    currentManagement: 6.75,
  },
  {
    municipalityId: 2,
    municipalityName: "licínio de almeida",
    previousManagement: 6.88,
    currentManagement: 7.25,
  },
  {
    municipalityId: 3,
    municipalityName: "mortugaba",
    previousManagement: 5.83,
    currentManagement: 6.50,
  },
  {
    municipalityId: 4,
    municipalityName: "caculé",
    previousManagement: 5.50,
    currentManagement: 5.45,
  },
  {
    municipalityId: 5,
    municipalityName: "condeúba",
    previousManagement: 5.08,
    currentManagement: 5.30,
  },
];
