import { SiconfiResponseType, SiconfiAccountType } from "@/types/siconfi";

export const getSiconfiData = async ({
    municipalityCode,
    year,
    period,
    annex
    }: { municipalityCode: number; year: number; period: number; annex: string;
    }): Promise<SiconfiAccountType[]> => {

const params = new URLSearchParams({
    an_exercicio: String(year),
    nr_periodo: String(period),
    co_tipo_demonstrativo: "RREO",
    no_anexo: annex,
    co_esfera: "M",
    id_ente: String(municipalityCode),
});

const url = `https://apidatalake.tesouro.gov.br/ords/siconfi/tt/rreo?${params}`;
const response = await fetch(url);

if (!response.ok) {
    throw new Error(`Error SICONFI: ${response.status}`);
}

const data: SiconfiResponseType = await response.json();

const expenses = data.items.filter(
    (item) => item.coluna === "DESPESAS LIQUIDADAS ATÉ O BIMESTRE (d)"
);

const formattedExpenses: SiconfiAccountType[] = expenses.map((item) => ({
    conta: item.conta,
    valor: item.valor
}));

return formattedExpenses;

}

export const getSiconfiRevenueData = async ({
    municipalityCode,
    year,
    period
}: {
    municipalityCode: number;
    year: number;
    period: number;
}): Promise<SiconfiAccountType[]> => {

    const params = new URLSearchParams({
        an_exercicio: String(year),
        nr_periodo: String(period),
        co_tipo_demonstrativo: "RREO",
        no_anexo: "RREO-Anexo 01",
        co_esfera: "M",
        id_ente: String(municipalityCode),
    });

    const url = `https://apidatalake.tesouro.gov.br/ords/siconfi/tt/rreo?${params}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Error SICONFI: ${response.status}`);
    }

    const data: SiconfiResponseType = await response.json();

    return data.items
        .filter((item) => item.coluna === "Até o Bimestre (c)")
        .map((item) => ({
            conta: item.conta,
            valor: item.valor
        }));
};
