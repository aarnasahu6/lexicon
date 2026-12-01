import { macroAliases } from "../data/macroeconomics";
import { hindiFinanceAliases } from "../data/hindi-finance";
import { terms } from "../data/terms";
import { Language } from "../data/types";
export const normalizeLookup = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[—–-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
export function mainlyNonLatin(text: string) {
  const native = (text.match(/[\u0900-\u097f\u3400-\u9fff]/g) || []).length;
  return native > 20 && native > (text.match(/[a-z]/gi) || []).length;
}
const aliases: Record<string, string[]> = {
  Management: ["gestión", "gestion", "प्रबंधन"],
  ...macroAliases,
  "Earnings per share": ["eps", "diluted eps", "beneficio por acción"],
  "Pre-tax profit margin": ["pretax profit margin", "pre tax profit margin"],
  "Share buybacks": ["share repurchases", "buybacks", "recompras"],
  Dividend: ["dividends", "dividendos"],
  "Operating leverage": ["apalancamiento operativo"],
  "Client retention": ["customer retention", "retención de clientes"],
  "Capital allocation": ["asignación de capital"],
  "Year-over-year growth": ["yoy", "year over year growth"],
  "Forward-looking statements": ["forward looking statement"],
  Revenue: ["sales", "ventas", "ingresos"],
  Liquidity: ["liquidez"],
  Debt: ["loan", "préstamo", "deuda"],
  Equity: ["patrimonio"],
  Assets: ["activos"],
  Liabilities: ["pasivos"],
  "Working capital": ["capital de trabajo"],
  "Cash flow": ["flujo de caja"],
  "Gross margin": ["margen bruto"],
  "Operating margin": ["margen operativo"],
  "Operating expenses": ["gastos operativos", "costos operativos"],
  "Basis points": ["puntos basicos", "आधार अंक"],
  "Net income": ["beneficio neto"],
  Dilution: ["dilución"],
};

export function lookupNames(term: string): string[] {
  return [term, ...(aliases[term] || []), ...(hindiFinanceAliases[term] || [])];
}
export function matchingConcepts(text: string, language: Language) {
  const input = normalizeLookup(text);
  const nativePassage = mainlyNonLatin(text);
  return terms(language).filter((concept) =>
    lookupNames(concept.term).some((name) => {
      // An isolated OCR fragment like "loan" is insufficient in a Hindi passage.
      // Native-script terms, explicit multiword labels, and curated acronyms remain useful evidence.
      if (
        nativePassage &&
        !/[\u0900-\u097f]/.test(name) &&
        !name.includes(" ") &&
        !["fpi", "gdp", "pib", "eps", "ebitda"].includes(name.toLowerCase())
      )
        return false;
      const escaped = normalizeLookup(name).replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );
      return new RegExp(
        "(?:^|[^\\p{L}\\p{M}\\p{N}])" + escaped + "(?=$|[^\\p{L}\\p{M}\\p{N}])",
        "u",
      ).test(input);
    }),
  );
}
