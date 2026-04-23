import { XMLParser } from "fast-xml-parser";
import { Ledger } from "../types/ledger.js";

const parser = new XMLParser({
  ignoreAttributes: true,
  parseTagValue: true,
  trimValues: true,
});

export const parseLedgerResponse = (xml: string): Ledger[] => {
  const parsed = parser.parse(xml);

  const ledgers = parsed?.LEDGERS?.LEDGER;

  if (!ledgers) {
    return [];
  }
  const ledgerArray = Array.isArray(ledgers) ? ledgers : [ledgers];

  return ledgerArray.map((item: any) => ({
    name: item.NAME,
    parentGroup: item.PARENT,
    openingBalance: Number(item.OPENINGBALANCE || 0),
  }));
};
