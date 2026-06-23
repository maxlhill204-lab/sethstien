"use client";

import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { money, percent } from "@/lib/format";
import type { CompanyProfile, Quote } from "@/lib/types";
import { Pill } from "./ui";

export function QuoteTable({
  symbols,
  quotes,
  profiles,
  onAdd,
  onRemove,
  removeMode = false,
}: {
  symbols: string[];
  quotes: Record<string, Quote | undefined>;
  profiles?: Record<string, CompanyProfile | undefined>;
  onAdd?: (symbol: string) => void;
  onRemove?: (symbol: string) => void;
  removeMode?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="text-xs uppercase tracking-[0.16em] text-slate-500">
          <tr className="border-b border-white/10">
            <th className="py-3 pr-3">Symbol</th>
            <th className="px-3 py-3">Company</th>
            <th className="px-3 py-3 text-right">Price</th>
            <th className="px-3 py-3 text-right">Change</th>
            <th className="px-3 py-3">Source</th>
            <th className="py-3 pl-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {symbols.map((symbol) => {
            const quote = quotes[symbol];
            const positive = (quote?.percentChange ?? 0) >= 0;
            return (
              <tr key={symbol} className="border-b border-white/6">
                <td className="py-4 pr-3 font-semibold text-white">
                  <Link href={`/stock/${symbol}`} className="hover:text-emerald-300">{symbol}</Link>
                </td>
                <td className="px-3 py-4 text-slate-300">{profiles?.[symbol]?.name ?? "Market symbol"}</td>
                <td className="px-3 py-4 text-right text-white">{quote ? money(quote.price) : "Loading"}</td>
                <td className={`px-3 py-4 text-right ${positive ? "text-emerald-300" : "text-rose-300"}`}>{quote ? percent(quote.percentChange) : "..."}</td>
                <td className="px-3 py-4"><Pill tone="neutral">{quote ? (quote.cached ? "Finnhub cached" : "Finnhub") : "Loading"}</Pill></td>
                <td className="py-4 pl-3 text-right">
                  {removeMode ? (
                    <button type="button" onClick={() => onRemove?.(symbol)} className="inline-flex size-9 items-center justify-center rounded border border-white/10 text-slate-300 hover:border-rose-300 hover:text-rose-200" aria-label={`Remove ${symbol}`}>
                      <Trash2 size={16} />
                    </button>
                  ) : (
                    <button type="button" onClick={() => onAdd?.(symbol)} className="inline-flex size-9 items-center justify-center rounded border border-white/10 text-slate-300 hover:border-emerald-300 hover:text-emerald-200" aria-label={`Add ${symbol}`}>
                      <Plus size={16} />
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
