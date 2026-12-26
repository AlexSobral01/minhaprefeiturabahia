
import { ManagementCard } from "./ManagementCard";
import { getIndicators } from "./indicatorData";
import { IndicatorCard } from "./IndicatorCard";

type ManagementComparisonProps = {
  municipalityId: number;
  municipalityCode: string
};

export const ManagementComparison = async ({
  municipalityId,
  municipalityCode
}: ManagementComparisonProps) => {
  const indicators = await getIndicators(municipalityId, municipalityCode);

  return (
    <section className="mt-12">
      <header className="mb-6 flex items-start gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Comparativo de Gestões
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 md:text-base">
            Compare os indicadores municipais e acompanhe os resultados registrados durante as duas últimas gestões. Consulte dados como IDEB, cobertura da atenção básica, abastecimento de água, investimentos em obras públicas e outros indicadores importantes para entender a evolução do município e fiscalizar a administração pública.
          </p>
        </div>
      </header>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <ManagementCard />
        <ManagementCard current />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {indicators.map((indicator) => (
          <IndicatorCard key={indicator.title} indicator={indicator} />
        ))}
      </div>

      <aside className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/80 p-4 dark:border-blue-900 dark:bg-blue-950/40">
        <span
          className="material-symbols-outlined mt-0.5 text-2xl text-blue-700 dark:text-blue-300"
          aria-hidden="true"
        >
          lightbulb
        </span>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">
            O que esses dados mostram?
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            A comparação entre os períodos permite visualizar a evolução dos
            indicadores municipais e acompanhar as mudanças registradas em
            cada área.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Para chegar a esse resultado, somamos as notas do IDEB dos primeiros
            anos escolares e dos anos finais escolares e calculamos a média
            com os resultados disponíveis em cada gestão.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Na saúde, utilizamos os dados do Ministério da Saúde sobre a
            cobertura potencial da Atenção Primária à Saúde (APS) e
            calculamos a média dos resultados disponíveis em cada gestão.
          </p>
        </div>
      </aside>

      <div className="mt-4 flex items-start gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
        <span
          className="material-symbols-outlined text-base"
          aria-hidden="true"
        >
          info
        </span>
        <p>
          Os valores de Educação representam a média aritmética dos resultados
          oficiais do IDEB da rede municipal, considerando Anos Iniciais e
          Anos Finais. Fonte: INEP.
        </p>
      </div>
    </section>
  );
};
