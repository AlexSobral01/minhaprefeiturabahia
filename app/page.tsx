import Link from "next/link";
import { MaterialIcon } from "./components/MaterialIcon";
import MunicipalityCarousel from "./components/MunicipalityCarousel";

export default function Home() {
  return (
    <main className="my-18 mx-6">
      <MunicipalityCarousel />
      <section className="bg-[#FFFFFF] dark:bg-[#1C2D45] p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold">O que você pode descobrir</h2>
        <p className="text-gray-400">Explore informações públicas e descubra mais sobre a realidade dos municípios da Bahia</p>
        <div className="flex items-center mt-6 gap-4 ">
          <div className="bg-[#2457A7] text-white p-3 rounded-lg flex items-center justify-center">
            <MaterialIcon icon="account_balance" />
          </div>
          <div>
            <h4 className="font-bold">Dinheiro público</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Receitas, despesas e transferências recebidas pelos municípios.
            </p>
          </div>
        </div>
        <div className="flex items-center mt-6 gap-4 ">
          <div className="bg-green-600 text-white p-3 rounded-lg flex items-center justify-center">
            <MaterialIcon icon="monitoring" />
          </div>
          <div>
            <h4 className="font-bold">Indicadores municipais</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              população, educação, saúde e desenvolvimento
            </p>
          </div>
        </div>
        <div className="flex items-center mt-6 gap-4 ">
          <div className="bg-yellow-500 text-white p-3 rounded-lg flex items-center justify-center">
            <MaterialIcon icon="visibility" />
          </div>
          <div>
            <h4 className="font-bold">Transparência eleitoral</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Eleições, candidatos e resultados eleitorais
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#FFFFFF] dark:bg-[#1C2D45] p-6 rounded-lg shadow-md my-12">
        <h2 className="text-xl font-bold">Conheça sua região</h2>
        <p className="mb-4 text-gray-400">Informação, dados e transparência para entender melhor seu município.</p>
        <Link href={"/municipios"}>
          <button className="bg-[#267A68] text-white hover:bg-[#236b5b] duration-300 ease-in-out py-2 px-2 rounded flex items-center gap-2 cursor-pointer">
            Conhecer municípios
            <MaterialIcon icon="arrow_forward" />
          </button>
        </Link>
      </section>
    </main>
  );
}
