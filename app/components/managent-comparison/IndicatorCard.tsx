import { IndicatorType } from "./indicatorType";

export function IndicatorCard({ indicator }: { indicator: IndicatorType }) {
  const previous = Number(indicator.previousValue.replace(",", ".").replace("%", ""));
  const current = Number(indicator.currentValue.replace(",", ".").replace("%", ""));

  const increased = current > previous;
  const decreased = current < previous;

  const isIncrease = indicator.change.startsWith("+");

  const isPositive = indicator.increaseIsPositive ? isIncrease : !isIncrease;

  const changeStyle =
    increased || decreased
      ? isPositive
        ? "bg-green-100 text-green-900 dark:bg-green-950/60 dark:text-green-300"
        : "bg-red-100 text-red-900 dark:bg-red-800/60 dark:text-red-300"
      : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200";

  const arrow = increased ? "↑" : decreased ? "↓" : "—";
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#1C2D45] md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${indicator.iconBackground} ${indicator.color}`}
          >
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">
              {indicator.icon}
            </span>
          </span>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {indicator.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-300">
              {indicator.description}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-200">
          Fonte: {indicator.source}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-[1fr_auto_1fr_auto] items-center gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            2021 – 2024
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {indicator.previousValue}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {indicator.metric}
          </p>
        </div>

        <div className="h-16 w-px bg-slate-200 dark:bg-slate-600" />

        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            2025 – 2028
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {indicator.currentValue}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {indicator.metric}
          </p>
        </div>

        <div className={`flex min-h-20 min-w-24 flex-col items-center justify-center rounded-xl px-3 py-2 text-center ${changeStyle}`}>
          <p className="text-xl font-bold tracking-tight">
            <span aria-hidden="true">{arrow} </span>
            {indicator.change}
          </p>
          <p className="mt-1 text-xs font-semibold">{indicator.changeLabel}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-full rounded-full ${indicator.barColor} opacity-60`}
              style={{ width: `${indicator.previousBar}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
            {indicator.previousValue}
          </p>
        </div>
        <div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-full rounded-full ${indicator.barColor}`}
              style={{ width: `${indicator.currentBar}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
            {indicator.currentValue}
          </p>
        </div>
      </div>
    </article>
  );
}