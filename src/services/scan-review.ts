import { mainlyNonLatin, matchingConcepts } from "./term-matching";
// OCR confidence is a quality signal, not proof that a document was read correctly.
export function scanReviewReason(
  text: string,
  confidence?: number,
): string | null {
  if (confidence !== undefined && confidence < 70)
    return "The photo may have been read in the wrong language or contains unclear text. Select the language printed on the page and scan again, or correct the text below. No automatic explanation was generated.";
  if (mainlyNonLatin(text) && matchingConcepts(text, "English").length === 0)
    return "Text extracted, but no supported finance terms were found in this passage. Isolated English fragments will not be treated as the document’s topic. You can review or correct the text; Lexicon does not yet provide full-document translation.";
  return null;
}
export const noScanMatches =
  "No supported business terms were found in this text. This does not mean the document is about finance. Lexicon currently looks up business vocabulary; it cannot summarize or translate every document.";
