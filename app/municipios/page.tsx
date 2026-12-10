
import Link from "next/link";
import { municipalities } from "@/data/municipalities";

const MunicipalitiesPage = () => {
    return (
        <main className="mx-6 mt-20 mb-12 md:mx-10 lg:mx-auto lg:max-w-6xl">

            <section className="mb-10">
                <span className="mb-3 inline-block rounded-lg bg-[#16866A]/10 px-3 py-1 text-sm font-medium text-[#16866A] dark:bg-[#16866A]/20 dark:text-[#5DD6AE]">
                    Transparência municipal
                </span>

                <h1 className="text-3xl font-bold text-gray-900 dark:text-[#F0F4FA] md:text-4xl">
                    Conheça os municípios
                </h1>

                <p className="mt-3 max-w-2xl text-gray-600 dark:text-[#B0C0D5]">
                    Explore informações, indicadores e dados públicos dos municípios
                    da região. Acompanhe a população, os recursos públicos e muito mais.
                </p>
            </section>

            <section className="mb-8 rounded-2xl bg-linear-to-br from-[#87aeec] to-[#84d7c2] dark:from-[#122b53] dark:to-[#105e4b] p-6 text-white shadow-md md:p-8">
                <div className="max-w-2xl">
                    <span className="material-symbols-outlined mb-3 text-3xl">
                        location_city
                    </span>

                    <h2 className="text-2xl font-bold">
                        A informação começa pelo seu município.
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                        Selecione uma cidade para consultar seus indicadores,
                        conhecer sua realidade e acompanhar informações públicas.
                    </p>
                </div>
            </section>

            <section>
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-[#F0F4FA]">
                            Municípios disponíveis
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-[#B0C0D5]">
                            Selecione um município para explorar seus dados.
                        </p>
                    </div>

                    <span className="rounded-lg bg-[#2457A7]/10 px-3 py-2 text-sm font-semibold text-[#2457A7] dark:bg-blue-400/10 dark:text-blue-300">
                        {municipalities.length} municípios
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {municipalities.map((municipality) => (
                        <Link
                            key={municipality.id}
                            href={`/municipios/${municipality.slug}`}
                            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#354B65] dark:bg-[#1C2D45]"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={municipality.image}
                                    alt={`Imagem de ${municipality.name}`}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

                                <span className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-3 py-1 text-xs font-semibold text-[#16866A]">
                                    Bahia
                                </span>
                            </div>

                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-[#2457A7] dark:text-[#F0F4FA] dark:group-hover:text-blue-300">
                                    {municipality.name}
                                </h3>

                                <p className="mt-2 min-h-12 text-sm leading-relaxed text-gray-500 dark:text-[#B0C0D5]">
                                    {municipality.description}
                                </p>

                                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-[#354B65]">
                                    <span className="text-sm font-semibold text-[#16866A] dark:text-[#5DD6AE]">
                                        Explorar município
                                    </span>

                                    <span className="material-symbols-outlined text-[#16866A] transition-transform group-hover:translate-x-1 dark:text-[#5DD6AE]">
                                        arrow_forward
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

        </main>
    );
};

export default MunicipalitiesPage;
