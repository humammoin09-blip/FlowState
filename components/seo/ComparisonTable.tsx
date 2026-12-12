import React from "react";

export interface ComparisonRow {
  label: string;
  values: string[];
}

interface ComparisonTableProps {
  columns: string[];
  rows: ComparisonRow[];
  highlightColumnIndex?: number;
  caption?: string;
}

export default function ComparisonTable({
  columns,
  rows,
  highlightColumnIndex,
  caption,
}: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-zinc-900/50">
      <table className="w-full text-left border-collapse text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-white/10 bg-zinc-900/80">
            <th
              scope="col"
              className="py-3.5 px-4 sm:px-5 font-semibold text-zinc-200 whitespace-nowrap"
            >
              Feature
            </th>
            {columns.map((column, index) => {
              const isHighlighted = index === highlightColumnIndex;
              return (
                <th
                  key={column}
                  scope="col"
                  className={`py-3.5 px-4 sm:px-5 font-semibold whitespace-nowrap ${
                    isHighlighted ? "text-emerald-400" : "text-zinc-200"
                  }`}
                >
                  {column}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {rows.map((row) => (
            <tr key={row.label} className="hover:bg-zinc-900/40 transition-colors">
              <th
                scope="row"
                className="py-3.5 px-4 sm:px-5 font-medium text-zinc-100 align-top"
              >
                {row.label}
              </th>
              {row.values.map((value, index) => {
                const isHighlighted = index === highlightColumnIndex;
                return (
                  <td
                    key={`${row.label}-${index}`}
                    className={`py-3.5 px-4 sm:px-5 align-top leading-relaxed ${
                      isHighlighted ? "text-zinc-100" : "text-zinc-300"
                    }`}
                  >
                    {value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
