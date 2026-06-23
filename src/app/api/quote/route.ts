import { NextRequest, NextResponse } from "next/server";
import { getErrorMessage, getErrorStatus, getFinnhubQuote, normalizeTicker } from "@/lib/finnhub";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const apiKey = process.env.FINNHUB_API_KEY;

  try {
    const symbolsParam = searchParams.get("symbols");
    if (symbolsParam) {
      const symbols = [...new Set(symbolsParam.split(",").map((symbol) => normalizeTicker(symbol)))];
      const pairs = await Promise.all(symbols.map(async (symbol) => [symbol, await getFinnhubQuote(symbol, apiKey)] as const));
      return NextResponse.json({ data: Object.fromEntries(pairs), demo: false });
    }

    const symbol = normalizeTicker(searchParams.get("symbol"));
    const quote = await getFinnhubQuote(symbol, apiKey);
    return NextResponse.json({ data: quote, demo: false });
  } catch (error) {
    return NextResponse.json({ error: getErrorMessage(error), data: null, demo: false }, { status: getErrorStatus(error) });
  }
}
