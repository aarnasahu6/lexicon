import test from "node:test";
import assert from "node:assert/strict";
import { answerQuestion } from "../src/services/questions";
import { offlineResponse } from "../src/services/offline";
test("Spanish and Hindi definition questions return localized answers", () => {
  assert.match(
    answerQuestion("¿Qué es liquidez?", "Spanish").text,
    /Capacidad de atender pagos/,
  );
  assert.equal(
    answerQuestion("राजस्व क्या है?", "Hindi").concepts[0].term,
    "Revenue",
  );
});
test("comparison requires two terms and handles Hindi and Spanish", () => {
  for (const q of [
    "¿Qué diferencia hay entre ingresos y beneficio neto?",
    "राजस्व और शुद्ध आय में क्या अंतर है?",
  ]) {
    assert.equal(answerQuestion(q, "Hindi").concepts.length, 2);
  }
  assert.throws(
    () => answerQuestion("compare revenue and unicorns", "Spanish"),
    /two supported/,
  );
});
test("examples include actual professional usage", () => {
  const a = answerQuestion("Give an example of debt", "Spanish");
  assert.ok(a.text.includes(a.concepts[0].example));
});
test("unsupported causal and numeric questions do not masquerade as answers", () => {
  for (const q of [
    "Why did revenue fall?",
    "What is revenue in 2026?",
    "Should I buy debt?",
    "How do I calculate revenue?",
  ])
    assert.throws(() => answerQuestion(q, "Spanish"));
  assert.throws(() => answerQuestion("What is the weather?", "Spanish"));
});
test("scan follow-ups only use explicit terms or requested context", () => {
  assert.equal(
    answerQuestion("Explain these terms", "Spanish", "Revenue and debt")
      .concepts.length,
    2,
  );
  assert.throws(() =>
    answerQuestion("Why did this happen?", "Spanish", "Revenue and debt"),
  );
});
test("Understand uses question handling", () => {
  const result = offlineResponse({
    input: "¿Qué es liquidez?",
    language: "Spanish",
    action: "understand",
    stage: "Student",
    field: "Finance",
  });
  assert.equal(result.concepts[0].term, "Liquidity");
});
