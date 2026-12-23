interface KpiStripProps {
  total: number;
  saved: number;
  sent: number;
  active: number;
  responded: number;
  rate: number;
  offers: number;
}

export function KpiStrip({
  total,
  saved,
  sent,
  active,
  responded,
  rate,
  offers,
}: KpiStripProps) {
  const cards = [
    {
      label: 'Total postulaciones',
      value: total,
      sub: `${saved} guardadas · ${sent} enviadas`,
      dot: 'var(--chart-1)',
    },
    {
      label: 'Procesos activos',
      value: active,
      sub: 'Entrevistas y pruebas',
      dot: 'var(--chart-3)',
    },
    {
      label: 'Tasa de respuesta',
      value: `${rate}%`,
      sub: `${responded} de ${sent} enviadas`,
      dot: 'var(--chart-2)',
    },
    {
      label: 'Ofertas recibidas',
      value: offers,
      sub: offers > 0 ? '¡Excelente progreso!' : 'Sigue postulando',
      dot: 'var(--success)',
    },
  ];

  return (
    <section
      aria-label="Resumen"
      className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 sm:p-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[var(--muted-foreground)] truncate">
              {card.label}
            </span>
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: card.dot }}
            />
          </div>
          <div className="text-xl sm:text-2xl font-semibold tabular-nums mt-1">
            {card.value}
          </div>
          <div className="text-xs text-[var(--muted-foreground)] mt-0.5 truncate">
            {card.sub}
          </div>
        </div>
      ))}
    </section>
  );
}
