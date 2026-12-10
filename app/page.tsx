import { MaterialIcon } from "./components/MaterialIcon";
import MunicipalityCarousel from "./components/MunicipalityCarousel";

export default function Home() {
  return (
    <main className="my-18 mx-6">
      <section>
        <MunicipalityCarousel />
      </section>
      <section className="bg-[#1C2D45] text-white p-6 rounded-lg shadow-md"  >
        <h2 className="text-xl font-bold mb-4">Conheça sua região</h2>
        <p className="mb-4 text-gray-400">Informação, dados e transparencia para entender melhor seu município.</p>
        <button className="bg-[#267A68] text-white hover:bg-[#236b5b] duration-300 ease-in-out py-2 px-2 rounded flex items-center gap-2 cursor-pointer">
          Conhecer municípios
          <MaterialIcon icon="arrow_forward" />
        </button>
      </section>
    </main>
  );
}
