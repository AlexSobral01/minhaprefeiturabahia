import { getMunicipality } from "@/services/ibge";
import { ibgeTypes } from "@/types/ibgeTypes";

const MunicipalityPage = async () => {
    const ibgeResponse: ibgeTypes = await getMunicipality("2917409");
    console.log(ibgeResponse);
    return (
    <div className="my-20 mx-6">
        <div className="flex gap-1">
            <h3>{ibgeResponse.nome}</h3> - 
            <span>{ibgeResponse.microrregiao.mesorregiao.UF.sigla}</span>
        </div>
    </div>
    );
};

export default MunicipalityPage;