export const ManagementCard = ({ current = false }: { current?: boolean }) => {
  return (
    <article
      className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm md:p-6 ${
        current
          ? "border-blue-200 bg-linear-to-br from-blue-50 to-blue-100/80 dark:border-blue-900 dark:from-blue-950/60 dark:to-blue-900/30"
          : "border-slate-200 bg-linear-to-br from-slate-50 to-slate-100/80 dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70"
      }`}
    >
      <span
        className={`absolute inset-y-0 left-0 w-1.5 ${
          current ? "bg-blue-600" : "bg-slate-400"
        }`}
      />
      <div className="flex items-center justify-between gap-3">
        <div>
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
              current
                ? "border-blue-300 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200"
                : "border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
            }`}
          >
            {current ? "Gestão Atual" : "Gestão Anterior"}
          </span>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {current ? "2025 – 2028" : "2021 – 2024"}
          </h3>
        </div>
        <span
          className={`material-symbols-outlined text-5xl ${
            current ? "text-blue-600" : "text-slate-400"
          }`}
          aria-hidden="true"
        >
          groups
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-slate-200/80 pt-3 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
        <span className="material-symbols-outlined text-lg" aria-hidden="true">
          calendar_month
        </span>
        {current
          ? "Dados oficiais disponíveis sobre a gestão atual."
          : "Período completo: 4 anos"}
      </div>
    </article>
  );
}

