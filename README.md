# QuantMind AI

AI intelligent quantitative trading frontend prototype.

This project is a Vite + React + TypeScript prototype for an AI trading workstation. It currently focuses on frontend flows only:

- AI stock research and smart screening
- Individual stock research reports
- K-line style chart workbench with support/resistance and AI buy/sell markers
- Strategy factory and profit strategy lab
- Strategy marketplace with holdings, indicators, custom indicators, yearly backtests, and transfer tests
- Simulated portfolio and risk-control center

All market data, research data, strategies, and reports are mock data for product validation. Real market data, broker APIs, model training, and live trading are intentionally not implemented yet.

## Development

```bash
npm install
npm run dev
```

The project uses the npmmirror registry configured in `.npmrc`.

## Build

```bash
npm run build
```
