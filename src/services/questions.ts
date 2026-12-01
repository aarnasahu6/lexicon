import { Concept, Language } from "../data/types";
import { matchingConcepts, normalizeLookup } from "./term-matching";

export type Answer = { title: string; text: string; concepts: Concept[] };
export function answerQuestion(
  question: string,
  language: Language,
  context = "",
): Answer {
  const q = normalizeLookup(question).replace(/^[¿¡\s]+/, "");
  if (!q || q.length > 5000)
    throw new Error("Enter a question between 1 and 5,000 characters.");
  const compare =
    /\b(compare|difference|versus|vs|diferencia|comparar)\b|अंतर|तुलना/.test(q);
  const example =
    /\b(example|sentence|use|ejemplo|frase|usar)\b|उदाहरण|वाक्य/.test(q);
  const definition =
    /^(what (is|are|does)|define|explain|meaning|que (es|son|significa)|explica|define)|क्या|अर्थ|मतलब/.test(
      q,
    );
  const concepts = matchingConcepts(question, language).slice(0, 4);
  if (
    !concepts.length &&
    context &&
    /\b(these terms|these words|estos terminos|estas palabras)\b|इन शब्दों/.test(
      q,
    )
  )
    concepts.push(...matchingConcepts(context, language).slice(0, 4));
  if (!concepts.length)
    throw new Error(
      language === "Spanish"
        ? "No encuentro ese término en la biblioteca. Prueba: ¿Qué es liquidez?, diferencia entre ingresos y beneficio neto, o un ejemplo de deuda."
        : "यह शब्द अभी पुस्तकालय में नहीं है। पूछें: तरलता क्या है?, राजस्व और शुद्ध आय में अंतर, या ऋण का उदाहरण।",
    );
  if (
    /\d|\b(why|should|will|predict|calculate|cuanto|por que|deberia|calcula)\b|क्यों|कितना|चाहिए/.test(
      q,
    ) ||
    (!compare &&
      !example &&
      !definition &&
      /[?？]|^(how|when|where|como|cuando|donde)\b/.test(q))
  )
    throw new Error(
      language === "Spanish"
        ? "Puedo explicar términos, compararlos y mostrar ejemplos. No puedo determinar causas, hacer predicciones o calcular respuestas a partir de un documento. Pregunta qué significa un término específico."
        : "मैं शब्दों के अर्थ, तुलना और उदाहरण बता सकता हूँ। किसी दस्तावेज़ से कारण, भविष्यवाणी या गणना तय नहीं कर सकता। किसी खास शब्द का अर्थ पूछें।",
    );
  if (compare && concepts.length < 2)
    throw new Error(
      "Name two supported terms to compare, such as revenue and net income / ingresos y beneficio neto / राजस्व और शुद्ध आय.",
    );
  return {
    title: compare
      ? "Side-by-side comparison"
      : example
        ? "Examples of professional usage"
        : "Meaning",
    text: concepts
      .map(
        (t) =>
          `${t.term}\n${t.localizedExplanation}${example ? `\n\n${t.example}` : ""}`,
      )
      .join("\n\n"),
    concepts,
  };
}
export function isQuestion(text: string) {
  return /[?？]|^(what|how|why|when|where|define|compare|explain|give|que|como|cual|explica|diferencia|ejemplo)\b|क्या|अर्थ|मतलब|अंतर|उदाहरण/.test(
    normalizeLookup(text),
  );
}
