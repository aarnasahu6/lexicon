import { terms } from "../data/terms";
import { Language, SavedTerm } from "../data/types";
export function localizedSavedTerms(
  saved: SavedTerm[],
  language: Language,
): SavedTerm[] {
  const catalog = new Map(
    terms(language).map((term) => [term.term.toLowerCase(), term]),
  );
  return saved.map((item) => ({
    ...item,
    ...(catalog.get(item.term.toLowerCase()) || {
      localizedExplanation:
        language === "Spanish"
          ? "Todavía no hay una explicación en español para este término."
          : "इस शब्द के लिए हिंदी व्याख्या अभी उपलब्ध नहीं है।",
    }),
  }));
}
