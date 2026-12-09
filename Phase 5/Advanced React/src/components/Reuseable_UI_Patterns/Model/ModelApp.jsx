import { useState } from "react";
import Model from "./Model";

function ModelApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-md hover:bg-blue-700 active:scale-95 transition"
      >
        Open Modal
      </button>

      <Model isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2 className="text-lg font-semibold text-gray-900">
          Delete Product?
        </h2>
        <p className="text-sm text-gray-500">
          Are you sure you want to delete it? This action cannot be undone.
        </p>
      </Model>
    </div>
  );
}

export default ModelApp;