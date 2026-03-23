export default function AnalysisTable({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-gray-500 text-center py-8">Sem dados para mostrar</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Métrica</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Valor</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-700">{item.metric}</td>
              <td className="px-6 py-4 text-sm font-medium">{item.value}</td>
              <td className="px-6 py-4">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  item.status === 'ok' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
