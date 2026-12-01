import test from "node:test";
import assert from "node:assert/strict";
import { scanReviewReason } from "../src/services/scan-review";
import { offlineResponse } from "../src/services/offline";

test("wrong-language OCR cannot turn a low-confidence loan fragment into a topic", () => {
  assert.match(scanReviewReason("JKqIqq loan qqary", 45)!, /wrong language/);
});
test("Hindi election text with an isolated English word is not a finance explanation", () => {
  assert.match(
    scanReviewReason(
      "मतदाताओं की सहायता के लिये चुनाव सम्बन्धी शब्दावली प्रमाणित भाषा अनुवादकों द्वारा तैयार की गयी थी। loan",
      91,
    )!,
    /Isolated English fragments/,
  );
});
test("clear English business text can proceed", () => {
  assert.equal(
    scanReviewReason("The company is taking a loan to buy equipment.", 91),
    null,
  );
  assert.equal(scanReviewReason("Revenue grew."), null);
});
test("the provided election-glossary introduction does not match debt", () => {
  assert.throws(
    () =>
      offlineResponse({
        language: "English",
        action: "understand",
        stage: "Student",
        field: "General Business",
        input:
          "To assist voters with limited English proficiency, terminology was prepared by certified language translators. The glossary contains 6,294 words and phrases used in the administration of elections in the County of Los Angeles. The department welcomes feedback.",
      }),
    /No matching term/,
  );
});

test("Hindi FPI screenshot finds relevant concepts rather than a script warning", () => {
  const input =
    "रिकॉर्ड विदेशी निवेश (FPI Inflows): नवंबर 2026 में विदेशी निवेशकों ने भारतीय इक्विटी में ₹1.22 लाख करोड़ से ₹1.27 लाख करोड़ से अधिक का शुद्ध निवेश (Net Buying) किया, जिसे मासिक स्तर पर एक बड़ा रिकॉर्ड माना जा रहा है।";
  assert.equal(scanReviewReason(input, 91), null);
  const output = offlineResponse({
    language: "Hindi",
    action: "understand",
    stage: "Student",
    field: "Finance",
    input,
  });
  for (const term of [
    "Equity",
    "Foreign investment",
    "Foreign portfolio investment",
    "Net buying",
  ])
    assert.ok(
      output.concepts.some((t) => t.term === term),
      term,
    );
  assert.ok(!output.concepts.some((t) => t.term === "Debt"));
  assert.match(output.localizedExplanation, /शुद्ध खरीद/);
  assert.doesNotMatch(output.simpleMeaning, /1.22|2026|record/i);
});
test("Hindi-only finance terms work without English labels or whitespace at punctuation", () => {
  const input = "विदेशी पोर्टफोलियो निवेश। शुद्ध खरीद,इक्विटी।";
  const output = offlineResponse({
    language: "Spanish",
    action: "understand",
    stage: "Intern",
    field: "Finance",
    input,
  });
  assert.ok(output.concepts.some((t) => t.term === "Net buying"));
  assert.ok(
    output.concepts.some((t) => t.term === "Foreign portfolio investment"),
  );
});
test("low confidence still blocks a finance-looking OCR result", () => {
  assert.match(
    scanReviewReason("विदेशी पोर्टफोलियो निवेश (FPI Inflows)", 45)!,
    /wrong language/,
  );
});
