"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card, EmptyState, PageHeader, Pill } from "@/components/ui";
import { QuoteTable } from "@/components/quote-table";
import { useQuotes, useSearch } from "@/hooks/use-market";
import { useSimulator } from "@/hooks/use-simulator";

const popular = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL", "META", "SPY"];

export default function MarketsPage() {
  const [query, setQuery] = useState("");
  const { results, loading, error } = useSearch(query);
  const symbols = useMemo(() => (results.length ? results.map((item) => item.symbol) : popular), [results]);
  const { quotes, error: quoteError } = useQuotes(symbols);
  const simulator = useSimulator();

  return (
    <AppShell>
      <PageHeader title="Search markets" eyebrow="Real symbols" />
      <Card className="mb-5">
        <label className="flex items-center gap-3 rounded border border-white/10 bg-black/20 px-4 py-3">
          <Search size={20} className="text-slate-500" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ticker or company name" className="w-full bg-transparent text-white outline-none placeholder:text-slate-600" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill tone="neutral">Quotes served through secure backend API</Pill>
          {loading ? <Pill>Searching...</Pill> : null}
          {error ? <Pill tone="loss">{error}</Pill> : null}
          {quoteError ? <Pill tone="loss">{quoteError}</Pill> : null}
        </div>
      </Card>
      <Card>
        {symbols.length ? (
          <>
            <QuoteTable symbols={symbols} quotes={quotes} onAdd={simulator.addToWatchlist} />
            {results.length ? (
              <div className="mt-4 grid gap-2 md:grid-cols-2">
                {results.slice(0, 8).map((item) => (
                  <Link key={`${item.symbol}-${item.description}`} href={`/stock/${item.symbol}`} className="rounded border border-white/8 bg-black/15 p-3 hover:border-emerald-300/40">
                    <p className="font-semibold text-white">{item.displaySymbol}</p>
                    <p className="text-sm text-slate-400">{item.description}</p>
                  </Link>
                ))}
              </div>
            ) : null}
          </>
        ) : (
          <EmptyState title="No results" body="Try a different ticker or company name." />
        )}
      </Card>
    </AppShell>
  );
}
