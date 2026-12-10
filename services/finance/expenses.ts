import { SiconfiAccountType } from "@/types/siconfi";

const expenseFunctions = [
    "Legislativa",
    "Judiciária",
    "Administração",
    "Segurança Pública",
    "Assistência Social",
    "Previdência Social",
    "Saúde",
    "Trabalho",
    "Educação",
    "Cultura",
    "Urbanismo",
    "Habitação",
    "Saneamento",
    "Gestão Ambiental",
    "Ciência e Tecnologia",
    "Agricultura",
    "Organização Agrária",
    "Indústria",
    "Comércio e Serviços",
    "Comunicações",
    "Energia",
    "Transporte",
    "Desporto e Lazer",
    "Encargos Especiais"
];

export type ExpenseFunctionType = {
    funcao: string;
    valor: number;
    subfuncoes: {
        conta: string;
        valor: number;
    }[];
};

export function groupExpenses(
    expenses: SiconfiAccountType[]
): ExpenseFunctionType[] {

    const groupedExpenses: ExpenseFunctionType[] = [];

    let currentFunction: ExpenseFunctionType | null = null;

    for (const expense of expenses) {

    if (expenseFunctions.includes(expense.conta)) {

        currentFunction = {
            funcao: expense.conta,
            valor: expense.valor,
            subfuncoes: []
        };

        groupedExpenses.push(currentFunction);
    }
}

    return groupedExpenses;
}