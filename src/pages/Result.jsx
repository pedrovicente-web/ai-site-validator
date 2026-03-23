import { useParams, useNavigate } from 'react-router-dom';
import ScoreDisplay from '../components/ScoreDisplay';
import AnalysisTable from '../components/AnalysisTable';
import RecommendationsList from '../components/RecommendationsList';

export default function Result() {
  const { id } = useParams();
  const navigate = useNavigate();

  // TODO: Buscar dados reais da API usando o `id`
  const mockResult = {
    url: 'https://example.com',
    overallScore: 78,
    metrics: [
      { metric: 'Performance', value: '85ms', status: 'ok' },
      { metric: 'SEO Score', value: '92/100', status: 'ok' },
      { metric: 'Acessibilidade', value: '76/100', status: 'warning' },
      { metric: 'Mobile Score', value: '88/100', status: 'ok' }
    ],
    recommendations: [
      'Otimizar imagens para web',
      'Implementar lazy loading',
      'Melhorar contraste de cores para acessibilidade',
      'Adicionar alt text em todas as imagens',
      'Reduzir tamanho do bundle JavaScript'
    ]
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Resultado da Análise</h2>
        <p className="text-gray-600 mt-1">{mockResult.url}</p>
        <p className="text-gray-500 text-xs mt-2">ID: {id}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="md:col-span-2">
          <ScoreDisplay score={mockResult.overallScore} category="Score Geral" />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Métricas Detalhadas</h3>
        <AnalysisTable data={mockResult.metrics} />
      </div>

      <div className="mb-8">
        <RecommendationsList recommendations={mockResult.recommendations} />
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/new')}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Nova Análise
        </button>
        <button
          onClick={() => navigate('/')}
          className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-medium"
        >
          Voltar ao Dashboard
        </button>
      </div>
    </div>
  );
}
