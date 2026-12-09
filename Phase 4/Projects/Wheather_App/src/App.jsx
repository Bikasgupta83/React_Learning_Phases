import { useState } from "react";
import { SearchBar } from "./components/SearchBar";
import { useWeather } from "./hooks/useWeather";
import { WheatherCard } from "./components/WheatherCard";

function App() {
  const { weather, error, loading, getWeather } = useWeather();
  const [city, setCity] = useState("");

  function handleCityFilter(searchItem) {
    setCity(searchItem);
    getWeather(searchItem);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-slate-800 tracking-tight mb-4">
        Weather App
      </h1>
      <SearchBar onSearch={handleCityFilter} />

      <div className="max-w-md mx-auto mt-6 text-center">
        <WheatherCard
          data={weather}
          loading={loading}
          error={error}
          city={city}
        />
      </div>
    </div>
  );
}

export default App;