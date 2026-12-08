import { getEstimatedPopulation } from "@/services/getEstimatedPopulation";
import { getPopulationCensus2022, getPopulationHistory } from "@/services/getPopulationHistory";
import { getMunicipality } from "@/services/ibge";
import { EstimatedPopulation } from "@/types/extimativePopulation";
import { IbgeTypes } from "@/types/ibgeTypes";
import { PopulationHistoryType } from "@/types/populationHistoryType";
import { formatPopulationHistory } from "@/util/formatPopulationHistory";

const MunicipalityPage = async () => {

    const ibgeResponse: IbgeTypes = await getMunicipality("2917409");
    const populationResponse: EstimatedPopulation[] = await getEstimatedPopulation("2917409");
    const population = populationResponse[0].resultados[0].series[0].serie;
    const year = Object.keys(population)[0];
    const totalPopulation = population[year];

    const populationHistory: PopulationHistoryType[] = await getPopulationHistory("2917409");
    const population2022: PopulationHistoryType[] = await getPopulationCensus2022("2917409");

    const formattedPopulationHistory = formatPopulationHistory(populationHistory, population2022);

    return (
    <div className="my-20 mx-6">
        <div className="flex gap-1">
            <h3>{ibgeResponse.nome}</h3> - 
            <span>{ibgeResponse.microrregiao.mesorregiao.UF.sigla}</span>
        </div>
        <h4>população atual</h4>
        <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
            {Number(totalPopulation).toLocaleString('pt-BR')}
            <span> Habitantes - {year}</span>
        </pre>
        <h4>populações por ano</h4>
        <div>{formattedPopulationHistory.map((item) => (
            <p key={item.year}>
                {item.year}: {item.population.toLocaleString('pt-BR')}
            </p>
        ))}</div>
    </div>
    );
};

export default MunicipalityPage;