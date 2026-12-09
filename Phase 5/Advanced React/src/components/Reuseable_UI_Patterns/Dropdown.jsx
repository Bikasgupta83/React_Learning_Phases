
import { useState } from "react";

export function Dropdown({options}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("All");

  function handleSelect(option) {
    setSelected(option);
    setIsOpen(false);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="relative w-80">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 shadow-sm transition hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-expanded={isOpen}
        >
          <span>{selected}</span>

          <span
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            ▼
          </span>
        </button>

        {isOpen && (
          <ul className="absolute left-0 top-full z-10 mt-2 w-full overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
            {options.map((option) => (
              <li key={option}>
                <button
                  onClick={() => handleSelect(option)}
                  className={`w-full px-4 py-3 text-left transition hover:bg-blue-50 hover:text-blue-600 ${
                    selected === option
                      ? "bg-blue-100 font-semibold text-blue-700"
                      : "text-gray-700"
                  }`}
                >
                  {option}
                  {selected === option && (
                    <span className="float-right">✓</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-6 text-base text-gray-600">
        Selected category:{" "}
        <span className="font-semibold text-blue-600">
          {selected}
        </span>
      </p>
    </div>
  );
}
