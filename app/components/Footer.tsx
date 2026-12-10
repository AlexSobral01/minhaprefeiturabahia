
import Link from "next/link";
import { Logo } from "./Logo";
import { MaterialIcon } from "./MaterialIcon";

export const Footer = () => {
  return (
    <footer className="bg-[#DCE5F0] dark:bg-[#192A40] text-[#172D49] dark:text-[#F0F4FA] mt-16">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 text-[#2457A7] dark:text-[#D6A84B]">
              <Logo />
              <span className="font-bold text-lg">
                Minha Prefeitura Bahia
              </span>
            </Link>

            <p className="text-sm text-[#52677F] dark:text-[#B0C0D5] leading-relaxed">
              Informação, transparência e dados públicos para ajudar
              os cidadãos a conhecer e acompanhar a realidade dos
              municípios baianos.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">
              Navegação
            </h3>

            <ul className="space-y-3 text-sm text-[#52677F] dark:text-[#B0C0D5]">
              <li>
                <Link href="/" className="hover:text-[#2457A7] dark:hover:text-[#6EA5F5] transition-colors">
                  Página inicial
                </Link>
              </li>
              <li>
                <Link href="/municipios" className="hover:text-[#2457A7] dark:hover:text-[#6EA5F5] transition-colors">
                  Municípios
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">
              Fontes de dados
            </h3>

            <ul className="space-y-3 text-sm text-[#52677F] dark:text-[#B0C0D5]">
              <li>
                <a href="https://www.ibge.gov.br/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2457A7] dark:hover:text-[#6EA5F5] transition-colors">
                  IBGE
                </a>
              </li>
              <li>
                <a href="https://sidra.ibge.gov.br/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2457A7] dark:hover:text-[#6EA5F5] transition-colors">
                  SIDRA
                </a>
              </li>
              <li>
                <a href="https://siconfi.tesouro.gov.br/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2457A7] dark:hover:text-[#6EA5F5] transition-colors">
                  SICONFI
                </a>
              </li>
              <li>
                <a href="https://www.tse.jus.br/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2457A7] dark:hover:text-[#6EA5F5] transition-colors">
                  TSE
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#CBD7E5] dark:border-[#354B65] mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#52677F] dark:text-[#B0C0D5]">
        <p>
            © 2026 Minha Prefeitura Bahia.
            Todos os direitos reservados.
        </p>

          <p className="flex items-center gap-1">
            Desenvolvido para fortalecer a cidadania.
            <MaterialIcon icon="favorite" />
          </p>
        </div>
      </div>
    </footer>
  );
};
