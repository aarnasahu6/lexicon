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
