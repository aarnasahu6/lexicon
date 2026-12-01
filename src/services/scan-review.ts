// OCR confidence is a quality signal, not proof that a document was read correctly.
export function scanReviewReason(
  text: string,
  confidence?: number,
): string | null {
  if (confidence !== undefined && confidence < 70)
    return "The photo may have been read in the wrong language or contains unclear text. Select the language printed on the page and scan again, or correct the text below. No automatic explanation was generated.";
  const nonLatin = (text.match(/[\u0900-\u097f\u3400-\u9fff]/g) || []).length;
  const latin = (text.match(/[a-z]/gi) || []).length;
  if (nonLatin > 20 && nonLatin > latin)
    return "Text extracted. Lexicon can read this script, but its current glossary cannot translate or explain a full document in this script. Paste an English translation to look up supported business terms. Isolated English fragments will not be treated as the document’s topic.";
  return null;
}
export const noScanMatches =
  "No supported business terms were found in this text. This does not mean the document is about finance. Lexicon currently looks up business vocabulary; it cannot summarize or translate every document.";
