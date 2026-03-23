export default function ScoreDisplay({ score, category }) {
  const getColor = (value) => {
    if (value >= 80) return 'text-green-600';
    if (value >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <p className="text-gray-600 text-sm uppercase tracking-wide">{category}</p>
      <div className={`text-5xl font-bold mt-2 ${getColor(score)}`}>
        {score}
      </div>
      <p className="text-gray-500 text-sm mt-2">/100</p>
    </div>
  );
}
