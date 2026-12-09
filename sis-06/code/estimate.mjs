import { validateRequest } from './validation.mjs';

export function estimate(stockText, sheetsText) {
  const request = validateRequest(stockText, sheetsText);
  if (request.status) return request;

  const { stock, sheets } = request;
  const packs = Math.ceil(sheets / stock.packSize);
  return {
    status: 'ready',
    packs,
    leftover: packs * stock.packSize - sheets,
    message: `${stock.code} · ${sheets} ${sheets === 1 ? 'sheet' : 'sheets'} requested · ${stock.packSize} sheets per pack.`,
  };
}
