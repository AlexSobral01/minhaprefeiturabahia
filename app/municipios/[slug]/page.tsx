export const instant = false;

import { ManagementComparison } from "@/app/components/managent-comparison";
import { municipalities } from "@/data/municipalities";
import { getSiconfiData, getSiconfiRevenueData } from "@/services/finance/siconfi";
import { getEstimatedPopulation } from "@/services/population/getEstimatedPopulation";
import { getPopulationCensus2022, getPopulationHistory } from "@/services/population/getPopulationHistory";
import { getMunicipality } from "@/services/population/ibge";
import { EstimatedPopulation } from "@/types/extimativePopulation";
import { IbgeTypes } from "@/types/ibgeTypes";
import { PopulationHistoryType } from "@/types/populationHistoryType";
import { formatPopulationHistory } from "@/util/formatPopulationHistory";
import Link from "next/link";
import { notFound } from "next/navigation";

type MunicipalityPageProps = {
    params: Promise<{
        slug: string;
    }>
}

const MunicipalityPage = async ({ params }: MunicipalityPageProps) => {

    const { slug } = await params;

    const municipality = municipalities.find((item) => item.slug === slug)
        if (!municipality) {
            notFound();
        }

    const ibgeResponse: IbgeTypes = await getMunicipality(municipality?.ibgeCode);
    const populationResponse: EstimatedPopulation[] = await getEstimatedPopulation(municipality.ibgeCode);
    const population = populationResponse[0].resultados[0].series[0].serie;
    const year = Object.keys(population)[0];
    const totalPopulation = population[year];

    const populationHistory: PopulationHistoryType[] = await getPopulationHistory(municipality.ibgeCode);
    const population2022: PopulationHistoryType[] = await getPopulationCensus2022(municipality.ibgeCode);

    const formattedPopulationHistory = formatPopulationHistory(populationHistory, population2022);
    const data = await getSiconfiData({
        municipalityCode: Number(municipality.ibgeCode),
        year: 2025,
        period: 6,
        annex: "RREO-Anexo 02"
    });

    const totalExpenses = data.find(
        (item) => item.conta === "TOTAL (III) = (I + II)"
    )?.valor ?? 0;

    const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);
};

    const revenueData = await getSiconfiRevenueData({
    municipalityCode: Number(municipality.ibgeCode),
    year: 2025,
    period: 6
    });
    
    const totalRevenue = revenueData.find(
    (item) => item.conta === "TOTAL DAS RECEITAS (V) = (III + IV)"
    )?.valor ?? 0;

    return (
        <main className="mx-6 mt-20 mb-12 md:mx-10 lg:mx-auto lg:max-w-6xl">

            <section className="mb-10">
                <nav className="mb-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Link href={"/"}>Inicio</Link>
                    <span>/</span>
                    <Link href={"/municipios"}>Municípios</Link>
                    <span>/</span>
                    <Link href={"/municipios/" + municipality.name.toLocaleLowerCase()} className="text-[#2457A7] dark:text-blue-400">
                        {municipality.name}
                    </Link>
                </nav>

                <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-[#1C2D45] md:p-8">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="rounded-lg bg-[#16866A]/10 px-2 py-1 text-sm text-[#16866A] dark:bg-[#16866A]/20 dark:text-[#5DD6AE]">
                            Município da Bahia
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            {ibgeResponse.microrregiao.mesorregiao.UF.sigla}
                        </span>
                    </div>

                    <h1 className="text-3xl text-gray-900 dark:text-[#F0F4FA] md:text-4xl">
                        {municipality.name}
                    </h1>

                    <p className="mt-3 max-w-2xl text-gray-600 dark:text-[#B0C0D5]">
                        {municipality.description}
                    </p>
                </div>
            </section>

            <section className="mb-10">
                <div className="mb-4">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-[#F0F4FA]">
                        População
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-[#B0C0D5]">
                        Conheça o tamanho da população do município.
                    </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#87aeec] to-[#84d7c2] dark:from-[#122b53] dark:to-[#105e4b] p-6 text-white shadow-md md:p-8">
                    <div className="relative z-10">
                        <div className="mb-5 flex items-center gap-2 text-blue-100">
                            <span className="material-symbols-outlined">
                                groups
                            </span>
                            <span className="text-sm font-medium">
                                População estimada
                            </span>
                        </div>

                        <p className="text-4xl tracking-tight md:text-5xl">
                            {Number(totalPopulation).toLocaleString("pt-BR")}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-blue-100">
                            <span>Habitantes</span>
                            <span>•</span>
                            <span>Referência: {year}</span>
                        </div>
                    </div>

                    <span className="material-symbols-outlined absolute -right-5 -bottom-8 text-[180px] text-white/10">
                        groups
                    </span>
                </div>
            </section>

            <section>
                <div className="mb-5">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-[#F0F4FA]">
                        Histórico populacional
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-[#B0C0D5]">
                        Acompanhe como a população mudou ao longo dos anos.
                    </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#354B65] dark:bg-[#1C2D45]">
                    <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-5 py-4 dark:border-[#354B65] dark:bg-[#263B56]">
                        <span className="text-sm font-semibold text-gray-600 dark:text-[#B0C0D5]">
                            Ano
                        </span>
                        <span className="text-sm font-semibold text-gray-600 dark:text-[#B0C0D5]">
                            Habitantes
                        </span>
                    </div>

                    <div className="divide-y divide-gray-100 dark:divide-[#354B65]">
                        {formattedPopulationHistory.map((item) => (
                            <div
                                key={item.year}
                                className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-gray-50 dark:hover:bg-[#263B56]"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16866A]/10 text-sm font-bold text-[#16866A] dark:bg-[#16866A]/20 dark:text-[#5DD6AE]">
                                        <span className="material-symbols-outlined text-lg">
                                            calendar_month
                                        </span>
                                    </span>

                                    <span className="font-semibold text-gray-800 dark:text-[#F0F4FA]">
                                        {item.year}
                                    </span>
                                </div>

                                <span className="font-semibold tabular-nums text-gray-700 dark:text-[#B0C0D5]">
                                    {item.population.toLocaleString("pt-BR")}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="mt-6 flex items-start gap-2 text-xs text-gray-500 dark:text-[#B0C0D5]">
                <span className="material-symbols-outlined text-base">
                    info
                </span>
                <p>
                    Fonte: Instituto Brasileiro de Geografia e Estatística (IBGE).
                    Dados populacionais obtidos por meio do SIDRA.
                </p>
            </div>
            
            <section className="mt-10">
                <div className="mb-5">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-[#F0F4FA]">
                        Receitas e despesas
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-[#B0C0D5]">
                        Acompanhe quanto dinheiro entrou e quanto foi gasto pelo município.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#354B65] dark:bg-[#1C2D45]">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16866A]/10 text-[#16866A] dark:bg-[#16866A]/20 dark:text-[#5DD6AE]">
                                <span className="material-symbols-outlined">
                                    trending_up
                                </span>
                            </span>

                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-[#F0F4FA]">
                                    Dinheiro recebido
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-[#B0C0D5]">
                                    Receitas arrecadadas
                                </p>
                            </div>
                        </div>

                        <p className="text-2xl font-bold text-[#16866A] dark:text-[#5DD6AE]">
                            {formatCurrency(totalRevenue)}
                        </p>

                        <p className="mt-2 text-sm text-gray-500 dark:text-[#B0C0D5]">
                            Total de receitas arrecadadas pelo município no período.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#354B65] dark:bg-[#1C2D45]">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                                <span className="material-symbols-outlined">
                                    trending_down
                                </span>
                            </span>

                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-[#F0F4FA]">
                                    Dinheiro gasto
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-[#B0C0D5]">
                                    Despesas liquidadas
                                </p>
                            </div>
                        </div>

                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                            {formatCurrency(totalExpenses)}
                        </p>

                        <p className="mt-2 text-sm text-gray-500 dark:text-[#B0C0D5]">
                            Até o 6º bimestre de 2025.
                        </p>
                    </div>
                </div>

                <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#354B65] dark:bg-[#1C2D45]">
                    <h3 className="mb-2 font-semibold text-gray-900 dark:text-[#F0F4FA]">
                        Onde o dinheiro foi gasto?
                    </h3>

                    <p className="mb-4 text-sm text-gray-500 dark:text-[#B0C0D5]">
                        Veja como as despesas do município estão distribuídas
                        entre as diferentes áreas de atuação.
                    </p>

                    <div className="divide-y divide-gray-100 dark:divide-[#354B65]">
                        {data
                            .filter((item) =>
                                [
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
                                ].includes(item.conta)
                            )
                            .map((item) => (
                                <div
                                    key={item.conta}
                                    className="flex items-center justify-between gap-3 py-4"
                                >
                                    <span className="font-medium text-gray-800 dark:text-[#F0F4FA]">
                                        {item.conta}
                                    </span>

                                    <span className="shrink-0 font-semibold tabular-nums text-gray-700 dark:text-[#B0C0D5]">
                                        {formatCurrency(item.valor)}
                                    </span>
                                </div>
                            ))}
                    </div>
                </div>

                <div className="mt-4 flex items-start gap-2 text-xs text-gray-500 dark:text-[#B0C0D5]">
                    <span className="material-symbols-outlined text-base">
                        info
                    </span>
                    <p>
                        Fonte: Secretaria do Tesouro Nacional (SICONFI).
                        Despesas apresentadas conforme os dados oficiais disponíveis.
                    </p>
                </div>
            </section>

            <ManagementComparison municipalityId={municipality.id} municipalityCode={municipality.ibgeCode} />

        </main>
    );

};

export default MunicipalityPage;