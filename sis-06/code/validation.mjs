import { catalogue } from './catalogue.mjs';

export function validateRequest(stockText, sheetsText) {
  const quantity = typeof sheetsText === 'string' ? sheetsText.trim() : '';
  const sheets = Number(quantity);
  if (!/^[0-9]+$/.test(quantity) || sheets < 1 || sheets > 500) {
    return {
      status: 'invalid_quantity',
      message: 'Enter a whole number of sheets from 1 to 500, using digits 0–9.',
    };
  }

  const code = typeof stockText === 'string' ? stockText.trim().toUpperCase() : '';
  const stock = catalogue.find((entry) => entry.code === code);
  if (!stock) {
    return {
      status: 'unknown_stock',
      message: 'That stock code is unknown. Enter a stock code from the catalogue below.',
    };
  }
  if (stock.held) {
    return {
      status: 'stock_held',
      message: 'SLATE is on hold. To use MIST instead, enter MIST and submit again.',
    };
  }
  return { stock, sheets };
}
