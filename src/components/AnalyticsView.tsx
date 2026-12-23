import { useMemo } from 'react';
import { STATUSES } from '../data/seed';
import type { JobApplication } from '../types/job';

interface AnalyticsViewProps {
  jobs: JobApplication[];
}

export function AnalyticsView({ jobs }: AnalyticsViewProps) {
  const analytics = useMemo(() => {
    const total = jobs.length;

    const funnel = [
      { label: 'Total registradas', count: total, color: 'var(--chart-5)' },
      {
        label: 'Postuladas o más',
        count: jobs.filter((j) => j.status !== 'saved').length,
        color: 'var(--chart-1)',
      },
      {
        label: 'Entrevista o más',
        count: jobs.filter((j) =>
          ['interview', 'challenge', 'offer'].includes(j.status),
        ).length,
        color: 'var(--chart-3)',
      },
      {
        label: 'Prueba técnica / Oferta',
        count: jobs.filter((j) => ['challenge', 'offer'].includes(j.status))
          .length,
        color: 'var(--chart-4)',
      },
      {
        label: 'Oferta recibida',
        count: jobs.filter((j) => j.status === 'offer').length,
        color: 'var(--success)',
      },
    ];

    const statusCounts = STATUSES.map((s) => ({
      ...s,
      count: jobs.filter((j) => j.status === s.id).length,
    }));
    const maxStatus = Math.max(1, ...statusCounts.map((c) => c.count));

    const modalities = [
      {
        label: 'Remoto',
        count: jobs.filter((j) => j.modality === 'Remoto').length,
        color: 'var(--chart-1)',
      },
      {
        label: 'Híbrido',
        count: jobs.filter((j) => j.modality === 'Híbrido').length,
        color: 'var(--chart-3)',
      },
      {
        label: 'Presencial',
        count: jobs.filter((j) => j.modality === 'Presencial').length,
        color: 'var(--chart-5)',
      },
    ];

    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const modalitySegments = modalities.reduce<
      {
        label: string;
        count: number;
        color: string;
        len: number;
        dashOffset: number;
      }[]
    >((acc, m) => {
      const prevOffset = acc.length
        ? acc[acc.length - 1].dashOffset - acc[acc.length - 1].len
        : 0;
      const frac = total ? m.count / total : 0;
      const len = frac * circumference;
      acc.push({ ...m, len, dashOffset: prevOffset });
      return acc;
    }, []);

    const tagCounts = new Map<string, number>();
    jobs.forEach((j) =>
      (j.tags || []).forEach((t) => {
        const key = t.trim();
        if (!key) return;
        tagCounts.set(key, (tagCounts.get(key) || 0) + 1);
      }),
    );
    const topTags = [...tagCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7);
    const maxTag = Math.max(1, ...topTags.map((t) => t[1]));

    return {
      total,
      funnel,
      statusCounts,
      maxStatus,
      modalities,
      modalitySegments,
      radius,
      circumference,
      topTags,
      maxTag,
    };
  }, [jobs]);

  // SVG layout constants for status bar chart
  const barW = 54;
  const gap = 18;
  const padL = 12;
  const padT = 22;
  const chartH = 130;
  const svgW =
    padL * 2 +
    analytics.statusCounts.length * barW +
    (analytics.statusCounts.length - 1) * gap;

  // SVG center coordinates for modality donut
  const cx = 70;
  const cy = 70;

  return (
    <main className="space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Funnel */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Embudo de conversión</h2>
            <span className="text-xs text-[var(--muted-foreground)]">
              Avance acumulado
            </span>
          </div>
          <div className="space-y-2.5">
            {analytics.funnel.map((stage) => {
              const pct = analytics.total
                ? Math.round((stage.count / analytics.total) * 100)
                : 0;
              return (
                <div key={stage.label} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{stage.label}</span>
                    <span className="tabular-nums text-[var(--muted-foreground)]">
                      {stage.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[var(--background)] overflow-hidden border border-[var(--card-border)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, background: stage.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Status Distribution */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Distribución por estado</h2>
            <span className="text-xs text-[var(--muted-foreground)]">
              Total actual
            </span>
          </div>
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgW} ${padT + chartH + 28}`}
              className="w-full max-w-[480px] mx-auto block"
              role="img"
              aria-label="Postulaciones por estado"
            >
              <line
                x1={padL}
                y1={padT + chartH}
                x2={svgW - padL}
                y2={padT + chartH}
                stroke="var(--border)"
                strokeWidth="1"
              />
              {analytics.statusCounts.map((item, i) => {
                const h = Math.round((item.count / analytics.maxStatus) * chartH);
                const x = padL + i * (barW + gap);
                const y = padT + (chartH - h);
                const shortLabel =
                  item.label.length > 9
                    ? item.label.slice(0, 8) + '…'
                    : item.label;
                return (
                  <g key={item.id}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={Math.max(h, 2)}
                      rx="6"
                      fill={item.dot}
                      opacity={item.count ? 1 : 0.25}
                    />
                    <text
                      x={x + barW / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill="var(--foreground)"
                    >
                      {item.count}
                    </text>
                    <text
                      x={x + barW / 2}
                      y={padT + chartH + 18}
                      textAnchor="middle"
                      fontSize="12"
                      fill="var(--muted-foreground)"
                    >
                      {shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        {/* Modality Donut */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Modalidad de trabajo</h2>
            <span className="text-xs text-[var(--muted-foreground)]">
              Remoto vs Híbrido vs Presencial
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <svg
              viewBox="0 0 140 140"
              className="w-36 h-36 shrink-0"
              role="img"
              aria-label="Distribución por modalidad"
            >
              <circle
                cx={cx}
                cy={cy}
                r={analytics.radius}
                fill="none"
                stroke="var(--background)"
                strokeWidth="20"
              />
              {analytics.modalitySegments.map((m) => (
                <circle
                  key={m.label}
                  cx={cx}
                  cy={cy}
                  r={analytics.radius}
                  fill="none"
                  stroke={m.color}
                  strokeWidth="20"
                  strokeDasharray={`${m.len} ${analytics.circumference - m.len}`}
                  strokeDashoffset={m.dashOffset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
              ))}
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fontSize="18"
                fontWeight="600"
                fill="var(--foreground)"
              >
                {analytics.total}
              </text>
              <text
                x={cx}
                y={cy + 20}
                textAnchor="middle"
                fontSize="12"
                fill="var(--muted-foreground)"
              >
                total
              </text>
            </svg>
            <div className="flex-1 w-full space-y-2.5 text-xs">
              {analytics.modalities.map((m) => {
                const pct = analytics.total
                  ? Math.round((m.count / analytics.total) * 100)
                  : 0;
                return (
                  <div
                    key={m.label}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: m.color }}
                      />
                      <span className="font-medium">{m.label}</span>
                    </div>
                    <span className="tabular-nums text-[var(--muted-foreground)]">
                      {m.count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Top Tech Tags */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Tecnologías más pedidas</h2>
            <span className="text-xs text-[var(--muted-foreground)]">
              Top 7 etiquetas
            </span>
          </div>
          <div className="space-y-2">
            {analytics.topTags.length ? (
              analytics.topTags.map(([tag, count], i) => (
                <div key={tag} className="flex items-center gap-2.5 text-xs">
                  <span className="w-24 truncate font-medium">{tag}</span>
                  <div className="flex-1 h-2.5 rounded-full bg-[var(--background)] overflow-hidden border border-[var(--card-border)]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.round((count / analytics.maxTag) * 100)}%`,
                        background: `var(--chart-${(i % 6) + 1})`,
                      }}
                    />
                  </div>
                  <span className="w-6 text-right tabular-nums text-[var(--muted-foreground)]">
                    {count}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-[var(--muted-foreground)]">
                Agrega etiquetas de tecnología a tus postulaciones para ver
                tendencias aquí.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
