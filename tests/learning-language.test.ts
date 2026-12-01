import test from "node:test";
import assert from "node:assert/strict";
import { localizedSavedTerms } from "../src/services/learning-language";
import { terms } from "../src/data/terms";
import { offlineResponse } from "../src/services/offline";
test("saved Spanish cards switch to Hindi and back without losing progress", () => {
  const source = {
    ...terms("Spanish")[0],
    id: "saved-1",
    learned: true,
    created_at: "2026-01-01",
  };
  const snapshot = JSON.stringify(source);
  const hindi = localizedSavedTerms([source], "Hindi")[0];
  assert.equal(
    hindi.localizedExplanation,
    terms("Hindi")[0].localizedExplanation,
  );
  assert.notEqual(hindi.localizedExplanation, source.localizedExplanation);
  assert.equal(hindi.id, source.id);
  assert.equal(hindi.learned, true);
  assert.equal(
    localizedSavedTerms([hindi], "Spanish")[0].localizedExplanation,
    source.localizedExplanation,
  );
  assert.equal(JSON.stringify(source), snapshot);
});
test("Spanish management sentence explains ambiguity instead of claiming costs doubled", () => {
  const result = offlineResponse({
    language: "Spanish",
    action: "understand",
    input:
      "La gestión aumenta al 100 % a medida que contratamos a más personas",
    stage: "Intern",
    field: "General Business",
  });
  assert.equal(result.responseKind, "scenario");
  assert.match(result.localizedExplanation, /no aclara/);
  assert.equal(result.concepts[0].term, "Management");
});
test("other management sentences still resolve vocabulary without invented interpretation", () => {
  const result = offlineResponse({
    language: "Spanish",
    action: "understand",
    input: "La gestión del equipo necesita mejorar.",
    stage: "Intern",
    field: "General Business",
  });
  assert.equal(result.responseKind, "glossary");
  assert.equal(result.concepts[0].term, "Management");
});
