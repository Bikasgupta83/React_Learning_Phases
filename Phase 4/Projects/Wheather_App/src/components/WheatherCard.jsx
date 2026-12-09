export function WheatherCard({ data, loading, error, city }) {
  if (loading) {
    return <p className="text-gray-500 font-semibold">Loading...</p>;
  }

  if (error) {
    return <p className="text-red-500 font-semibold">{error}</p>;
  }

  if (!data) {
    return <p className="text-gray-600">Search for a city to see its weather.</p>;
  }

  console.log(data);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold">{data.name}</h2>

      <p className="text-4xl font-extrabold my-2">
        {Math.round(data.main.temp)}°C
      </p>

      <p className="text-gray-600 capitalize">
        {data.weather[0].description}
      </p>
    </div>
  );
}