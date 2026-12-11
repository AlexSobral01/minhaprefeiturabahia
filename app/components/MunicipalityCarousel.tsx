"use client";

import { useState } from "react";
import { municipalities } from "@/data/municipalities";
import Link from "next/link";

export default function MunicipalityCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeMunicipality = municipalities[activeIndex];

  const handleNext = () => {
    setActiveIndex((currentIndex) =>
      (currentIndex + 1) % municipalities.length
    );
  };

  const handlePrevious = () => {
    setActiveIndex((currentIndex) =>
      (currentIndex - 1 + municipalities.length) % municipalities.length
    );
  };

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1C2D45] p-4 mb-12 rounded-lg shadow-md">
      <div className="mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Explore os municípios da Bahia
          </h2>

          <p className="mt-2 text-gray-400">
            Descubra informações detalhadas sobre cada município,
            incluindo dados demográficos, econômicos e culturais.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl">
          <div className="relative h-56 md:h-100">

            <img
              src={activeMunicipality.image}
              alt={activeMunicipality.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/75 pointer-events-none" />

            <button
              onClick={handlePrevious}
              aria-label="Município anterior"
              className="absolute left-0 md:left-4 top-1/2 z-20 -translate-y-1/2 rounded-full p-4 text-white md:text-gray-400 opacity-80 shadow-lg transition hover:text-yellow-400 hover:opacity-100 cursor-pointer"
            >
              <span className="material-symbols-outlined">
                arrow_back
              </span>
            </button>

            <button
              onClick={handleNext}
              aria-label="Próximo município"
              className="absolute right-0 md:right-4 top-1/2 z-20 -translate-y-1/2 rounded-full p-4 text-white md:text-gray-400 opacity-80 shadow-lg transition hover:text-yellow-400 hover:opacity-100 cursor-pointer"
            >
              <span className="material-symbols-outlined">
                arrow_forward
              </span>
            </button>

            <div className="absolute bottom-0 left-4 z-10 p-8 text-white">
              <h3 className="text-xl md:text-3xl font-bold">
                {activeMunicipality.name}
              </h3>

              <p className="mt-3 text-gray-400 text-xs md:text-base max-w-lg">
                {activeMunicipality.description}
              </p>

              <Link
                href={`/municipios/${activeMunicipality.slug}`}
                className="mt-6 inline-block rounded bg-[#267A68] text-sm px-2 md:px-3 py-1 md:py-2 text-white transition duration-300 hover:bg-[#236b5b]"
              >
                Explore este município
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
