
import { useState } from "react";
import { OverView } from "./OverView";
import { Reviews } from "./Reviews";
import { Details } from './Details';

export function Tabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabContent = {
    Overview: <OverView />,
    Details: <Details />,
    Reviews: <Reviews />,
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-2xl rounded-xl bg-white p-6 shadow-lg">
      <div className="flex border-b border-gray-200">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium transition-colors duration-200 ${
              activeTab === tab
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500 hover:text-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-lg bg-gray-50 p-5">
        <h3 className="mb-2 text-xl font-bold text-gray-800">
          {activeTab}
        </h3>

        <p className="text-gray-600">
          {tabContent[activeTab]}
        </p>
      </div>
    </div>
  );
}
