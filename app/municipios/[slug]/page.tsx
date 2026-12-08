import { getEstimatedPopulation } from "@/services/getEstimatedPopulation";
import { getMunicipality } from "@/services/ibge";
import { EstimatedPopulation } from "@/types/extimativePopulation";
import { IbgeTypes } from "@/types/ibgeTypes";

const MunicipalityPage = async () => {

    const ibgeResponse: IbgeTypes = await getMunicipality("2917409");
    const populationResponse: EstimatedPopulation[] = await getEstimatedPopulation("2917409");
    const population = populationResponse[0].resultados[0].series[0].serie;
    const year = Object.keys(population)[0];
    const totalPopulation = population[year];

    return (
    <div className="my-20 mx-6">
        <div className="flex gap-1">
            <h3>{ibgeResponse.nome}</h3> - 
            <span>{ibgeResponse.microrregiao.mesorregiao.UF.sigla}</span>
        </div>
        <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
            {Number(totalPopulation).toLocaleString('pt-BR')}
            <span> Habitantes - {year}</span>
        </pre>
        
    </div>
    );
};

export default MunicipalityPage;