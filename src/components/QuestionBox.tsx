import { useEffect, useState } from "react";
import { Card, Label, Input, Button, Copy, Notice } from "./ui";
import { Language } from "../data/types";
import { Answer, answerQuestion } from "../services/questions";
export default function QuestionBox({
  language,
  context = "",
}: {
  language: Language;
  context?: string;
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    setAnswer(null);
    setError("");
  }, [language, context]);
  return (
    <Card>
      <Label>
        {context
          ? "ASK ABOUT THE TERMS ON THIS PAGE"
          : "ASK A VOCABULARY QUESTION"}
      </Label>
      <Copy>
        Ask for a meaning, compare two terms, or request an example. Answers
        come from the local business glossary.
      </Copy>
      <Input
        accessibilityLabel="Vocabulary question"
        multiline
        maxLength={5000}
        value={question}
        onChangeText={(v) => {
          setQuestion(v);
          setAnswer(null);
          setError("");
        }}
        placeholder={
          language === "Spanish"
            ? "¿Qué diferencia hay entre ingresos y beneficio neto?"
            : "राजस्व और शुद्ध आय में क्या अंतर है?"
        }
      />
      <Button
        disabled={!question.trim()}
        onPress={() => {
          setAnswer(null);
          setError("");
          try {
            setAnswer(answerQuestion(question, language, context));
          } catch (e) {
            setError(e instanceof Error ? e.message : "Please try again.");
          }
        }}
      >
        Answer question →
      </Button>
      {error ? <Notice error>{error}</Notice> : null}
      {answer && (
        <>
          <Label>{answer.title}</Label>
          <Copy>{answer.text}</Copy>
        </>
      )}
    </Card>
  );
}
