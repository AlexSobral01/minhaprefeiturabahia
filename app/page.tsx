import { MaterialIcon } from "./components/MaterialIcon";
import MunicipalityCarousel from "./components/MunicipalityCarousel";

export default function Home() {
  return (
    <main className="my-18 mx-6">
      <section>
        <MunicipalityCarousel />
      </section>
      <section className="bg-gray-900 text-white p-6 rounded-lg shadow-md"  >
        <h2 className="text-xl font-bold mb-4">Conheça sua região.</h2>
        <p className="mb-4">Informação, dados e transparencia para entender melhor seu município.</p>
        <button className="bg-white text-black hover:bg-gray-300 duration-300 ease-in-out py-2 px-2 rounded flex items-center gap-2">
          Conhecer municípios
          <MaterialIcon icon="arrow_forward" />
        </button>
      </section>
    </main>
  );
}
