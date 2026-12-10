export const instant = false;

import { municipalities } from "@/data/municipalities";
import { getEstimatedPopulation } from "@/services/getEstimatedPopulation";
import { getPopulationCensus2022, getPopulationHistory } from "@/services/getPopulationHistory";
import { getMunicipality } from "@/services/ibge";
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

        </main>
    );

};

export default MunicipalityPage;