"use client";

import React from "react";

// Gráfico de barras mock (SVG puro)
export function BarChart({
  data,
  height = 200,
  color = "#3563ef",
}: {
  data: { mes: string; valor: number }[];
  height?: number;
  color?: string;
}) {
  const max = Math.max(...data.map((d) => d.valor));
  return (
    <div className="flex items-end gap-3" style={{ height }}>
      {data.map((d) => (
        <div key={d.mes} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-lg transition-all hover:opacity-80"
              style={{
                height: `${(d.valor / max) * 100}%`,
                background: `linear-gradient(180deg, ${color}, ${color}99)`,
              }}
              title={`${d.mes}: ${d.valor}`}
            />
          </div>
          <span className="text-xs font-medium text-slate-400">{d.mes}</span>
        </div>
      ))}
    </div>
  );
}

// Donut mock (SVG)
export function DonutChart({
  data,
  size = 180,
}: {
  data: { label: string; valor: number; color: string }[];
  size?: number;
}) {
  const total = data.reduce((s, d) => s + d.valor, 0);
  const radius = 70;
  const circ = 2 * Math.PI * radius;
  let offset = 0;
  return (
    <div className="flex items-center gap-6">
      <svg width={size} height={size} viewBox="0 0 180 180" className="-rotate-90">
        <circle cx="90" cy="90" r={radius} fill="none" stroke="#eef2f7" strokeWidth="20" />
        {data.map((d, i) => {
          const len = (d.valor / total) * circ;
          const el = (
            <circle
              key={i}
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth="20"
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="space-y-2.5">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-2.5">
            <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
            <span className="text-sm text-slate-600">{d.label}</span>
            <span className="ml-auto text-sm font-semibold text-slate-800">{d.valor}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Línea mock (sparkline grande)
export function LineChart({
  data,
  height = 200,
  color = "#06b6d4",
}: {
  data: { mes: string; valor: number }[];
  height?: number;
  color?: string;
}) {
  const max = Math.max(...data.map((d) => d.valor)) * 1.1;
  const min = Math.min(...data.map((d) => d.valor)) * 0.85;
  const w = 100;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = 100 - ((d.valor - min) / (max - min)) * 100;
    return { x, y };
  });
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const area = `${path} L ${w} 100 L 0 100 Z`;
  return (
    <div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height, width: "100%" }}>
        <defs>
          <linearGradient id="lc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#lc)" />
        <path d={path} fill="none" stroke={color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="1.4" fill={color} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between">
        {data.map((d) => (
          <span key={d.mes} className="text-xs font-medium text-slate-400">{d.mes}</span>
        ))}
      </div>
    </div>
  );
}

// Barra de progreso radial / lineal
export function ProgressBar({ value, color = "#3563ef" }: { value: number; color?: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}
