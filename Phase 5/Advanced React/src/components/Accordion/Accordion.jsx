
import { useState } from "react";
import AccordionFQA from "./AccordionFQA";

export function Accordion() {
  const [activeQuestion, setActiveQuestion] = useState(null);

  function handleToggle(question) {
    setActiveQuestion(
      activeQuestion === question ? null : question
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">

        {Object.entries(AccordionFQA).map(([question, answer]) => (
          <div key={question} className="border-b border-gray-200 last:border-b-0">
            <button
              className={`flex w-full items-center justify-between px-5 py-4 text-left font-semibold transition focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 ${
                activeQuestion === question
                  ? "bg-blue-50 text-blue-700"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
              onClick={() => handleToggle(question)}
              aria-expanded={activeQuestion === question}
            >
              <span>{question}</span>

              <span className="ml-4 text-xl text-blue-600">
                {activeQuestion === question ? "−" : "+"}
              </span>
            </button>

            {activeQuestion === question && (
              <div className="border-t border-gray-200 bg-white px-5 py-4">
                <p className="leading-relaxed text-gray-600">
                  {answer}
                </p>
              </div>
            )}
          </div>
        ))}

      </div>
    </div>
  );
}
