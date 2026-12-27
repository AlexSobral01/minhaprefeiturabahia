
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

        <div className="min-w-0 flex-1">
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

          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            No saneamento básico, criamos uma métrica própria a partir dos
            dados do Ministério da Saúde sobre as amostras de água coletadas
            nos municípios. Selecionamos três parâmetros — cloro residual livre,
            cor aparente e turbidez — e verificamos quantas amostras atenderam
            aos limites estabelecidos para os três. O resultado é apresentado em
            percentual.
          </p>

          <details className="group mt-4 border-t border-blue-200 pt-3 dark:border-blue-900">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-blue-800 dark:text-blue-300">
              <span>Mais sobre o saneamento básico</span>

              <span className="material-symbols-outlined transition-transform duration-200 group-open:rotate-180">
                expand_more
              </span>
            </summary>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                Para avaliar a qualidade da água, utilizamos os registros do
                SISAGUA (Ministério da Saúde), considerando três parâmetros:
                turbidez, cor aparente e cloro residual livre.
              </p>

              <p>
                Nossa análise considera exclusivamente amostras de sistemas
                de abastecimento de água (SAA) coletadas em
                <strong className="text-slate-800 dark:text-slate-100">
                  {" "}Cavalete/Hidrômetro
                </strong>
                , ponto que permite avaliar a água no local de fornecimento
                ao consumidor.
              </p>

              <p>
                Também existem registros de outros pontos do sistema, como
                reservatórios de distribuição. Esses dados são importantes
                para acompanhar a qualidade da água durante o processo de
                abastecimento, mas representam etapas diferentes e não devem
                ser misturados nesta comparação.
              </p>

              <p>
                Por isso, adotamos um único tipo de ponto de coleta para todos
                os municípios e anos analisados. Essa padronização permite
                comparar os resultados sob o mesmo critério, evitando que
                diferenças nos locais de coleta distorçam a análise.
              </p>

              <div>
                <p className="mb-2 font-semibold text-slate-800 dark:text-slate-100">
                  Limites utilizados na avaliação:
                </p>

                <ul className="list-disc space-y-1 pl-5">
                  <li>Turbidez: de 0 a 5 uT.</li>
                  <li>Cor aparente: de 0 a 15 uH.</li>
                  <li>Cloro residual livre: de 0,2 a 5 mg/L.</li>
                </ul>
              </div>

              <p>
                Uma amostra é considerada <strong>aprovada</strong> quando
                os três parâmetros estão dentro dos limites estabelecidos.
                Se pelo menos um estiver fora desses limites, a amostra é
                considerada reprovada. Quando falta algum dos parâmetros,
                ela é classificada como incompleta e não entra no cálculo
                da conformidade.
              </p>

              <p>
                <strong className="text-slate-800 dark:text-slate-100">
                  Importante:
                </strong>{" "}
                a ausência de resultados na nossa comparação não significa
                necessariamente ausência de dados no município. Pode haver
                registros de outros pontos de coleta que não fazem parte
                do critério adotado nesta métrica.
              </p>
            </div>
          </details>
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
