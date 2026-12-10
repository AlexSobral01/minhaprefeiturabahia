export type SiconfiResponseType = {
    items: SiconfiItemsType[];
}

type SiconfiItemsType = {
    "exercicio": number;
    "demonstrativo": string;
    "periodo": number;
    "periodicidade": string;
    "instituicao": string;
    "cod_ibge": number;
    "uf": string;
    "populacao": number;
    "anexo": string;
    "esfera": string;
    "rotulo": string;
    "coluna": string;
    "cod_conta": string;
    "conta": string;
    "valor": number;
}

export type SiconfiRevenueType = {
    conta: string;
    valor: number;
}

export type SiconfiAccountType = {
    conta: string;
    valor: number;
}