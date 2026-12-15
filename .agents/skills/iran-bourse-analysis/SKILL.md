---
name: iran-bourse-analysis
description: Analyze Tehran Stock Exchange, Fara Bourse, Codal disclosures, Iranian options, industry rotation, funds, commodity and energy exchange data with iran-bourse-mcp. Use for بورس ایران، تابلوخوانی، جریان پول، اختیار معامله، کدال، چرخش صنایع، BabiMind and Tahlil market reports.
---
# Iran Bourse Analysis

Use the connected `iran-bourse` MCP server as the preferred data interface. This skill contains analysis instructions, not a running server. Upstream: https://github.com/msmahdinejad/iran-bourse-mcp .

In BabiMind/Tahlil, complement the existing `skills/iran-market-realtime/SKILL.md` rather than replacing it. Preserve its source hierarchy, event-time rules, quality flags and canonical data envelope. An MCP response is not proof of an exchange-native tick feed.

## Data acquisition
1. Discover the actual available MCP tools and input schemas. Do not invent tool calls. If MCP is absent, use the documented CLI only when installed and approved, or consult the original data sources; otherwise explicitly report that live data is unavailable. See [setup](references/setup.md).
2. Call `market_status` before a live report. Include session date, acquisition time in Asia/Tehran, market state, source and units. Outside trading hours label the result as last-session data.
3. Normalize Persian/Arabic ticker spelling; distinguish different instrument classes. Use `search_symbol` to resolve ambiguities. Keep monetary quantities in rial internally and label conversions to toman (divide by 10).
4. Treat missing data as null, not zero. Label derived estimates and incomplete coverage. Use official TSETMC, Codal and exchange links where available. Never invent observations, dates, source links or backtests.

## Select the workflow
- **Market briefing:** `market_overview`, `indices`, `market_watch`, `industry_summary`, `top_movers`. Compare main/equal-weight index, real-money direction, traded value and breadth. Distinguish ordinary equity from funds and derivatives. Compare with same-time historical data when available.
- **Single stock:** `symbol_overview`, `quote`, `order_book`, `real_legal_flow`, `price_history`, `technical_indicators`, `shareholders`, `fundamentals`, `financial_statements`, `monthly_activity`, `codal_filings`. Reconcile dates and reporting periods. Analyze adjusted price action, fundamentals, liquidity, major risks and catalysts independently.
- **Industry rotation (BabiMind):** build comparable industry-level observations for current and previous trading weeks. Aggregate net retail flows, volumes and values over equivalent windows; compute buyer power as average retail buy value per buyer divided by average retail sell value per seller, when denominators are available; avoid averaging per-symbol ratios blindly. Use percentile ranks within comparable industries: net inflow 35%, buyer power 25%, relative traded value 25%, relative volume 15%. These are initial heuristic weights, not validated predictive weights. Use same-universe historical baselines; state the baseline, coverage and missing measures. If a metric is missing, flag the row as provisional or unranked; do not silently replace it with zero. Return top 10, prior-week rank, rank change, market context, bullish/base/bearish scenarios and invalidation signals.
- **Options:** `option_chain`, `option_strategy`, `option_arbitrage` as appropriate. Prioritize فملی، فولاد، ذوب، خودرو، وبملت، شپنا، شبندر، شتران when user does not specify a universe; verify current listing. Include expiry, strike, spot, executable bid/ask, spread, volume, open interest, contract size, moneyness, implied volatility and Greeks if available. Compute long-call break-even at expiry = strike + paid premium per unit; long-put = strike - premium; add costs consistently. Separate put/call volume ratio from open-interest ratio. Do not use stale last prices as executable prices. Show maximum loss, liquidity, assignment/exercise, fees and slippage assumptions. Apparent arbitrage is not guaranteed executable profit.
- **Screening:** `screener_reference` then `screen_stocks`; verify fields and filters. Check actual evidence for each match, trade activity, turnover, and adjusted-history coverage. Report selection rule and denominator.
- **Fundamentals:** check Codal filing date, reporting period, audited status, consolidated vs standalone figures, and units. Compare banks separately from industrial firms; do not compare incompatible metrics. Prefer primary filings over computed summaries where they disagree.
- **Funds/commodities/energy:** use `fund_ranking`, `etf_nav`, `commodity_market`, `energy_market` and `futures_market` where appropriate. Track NAV timestamp, premiums, offered vs executed quantities, units and currency. Never aggregate unlike quantities.

## Report contract
Write Persian by default. Separate observed facts, calculated metrics and hypotheses. Provide concise tables with dates, units and sources; report coverage, limitations and confidence. Discuss macro factors (USD/IRR, gold, copper, energy pricing, interest rates, policy) only using dated evidence; distinguish channels of impact from proven causality. Provide base/up/down scenarios and triggers without invented probabilities or guaranteed returns. Do not place trades or ask for trading account credentials.

For exact tool arguments, consult discovered schemas or https://github.com/msmahdinejad/iran-bourse-mcp/blob/main/docs/TOOLS.md .
