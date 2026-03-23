export default function RecommendationsList({ recommendations }) {
  if (!recommendations || recommendations.length === 0) {
    return <p className="text-gray-500 text-center py-8">Sem recomendações</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Recomendações</h3>
      <ul className="space-y-3">
        {recommendations.map((rec, idx) => (
          <li key={idx} className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
              {idx + 1}
            </span>
            <p className="text-gray-700 text-sm">{rec}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
