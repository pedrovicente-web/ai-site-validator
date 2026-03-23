import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnalysisForm from '../components/AnalysisForm';

export default function Dashboard() {
  const [analyses, setAnalyses] = useState([]);
  const navigate = useNavigate();

  const handleAnalysis = (url) => {
    // TODO: Integrar com serviço de análise
    console.log('Analisando URL:', url);

    // Mock data para exemplo
    const mockAnalysis = {
      id: Date.now(),
      url,
      date: new Date().toLocaleDateString('pt-PT'),
      score: Math.floor(Math.random() * 100)
    };

    setAnalyses([mockAnalysis, ...analyses]);

    // Redirecionar para resultado
    navigate(`/result/${mockAnalysis.id}`);
  };

  const handleClickAnalysis = (id) => {
    navigate(`/result/${id}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Dashboard</h2>

      <div className="mb-8">
        <AnalysisForm onSubmit={handleAnalysis} />
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Análises Recentes</h3>
        {analyses.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Nenhuma análise realizada ainda</p>
        ) : (
          <div className="space-y-2">
            {analyses.map((analysis) => (
              <button
                key={analysis.id}
                onClick={() => handleClickAnalysis(analysis.id)}
                className="w-full bg-white p-4 rounded-lg shadow-md flex justify-between items-center hover:shadow-lg hover:bg-blue-50 transition text-left"
              >
                <div>
                  <p className="font-medium text-gray-800">{analysis.url}</p>
                  <p className="text-sm text-gray-500">{analysis.date}</p>
                </div>
                <div className="text-2xl font-bold text-blue-600">{analysis.score}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
