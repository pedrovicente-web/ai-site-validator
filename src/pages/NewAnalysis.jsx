import { useNavigate } from 'react-router-dom';
import AnalysisForm from '../components/AnalysisForm';

export default function NewAnalysis() {
  const navigate = useNavigate();

  const handleSubmit = (url) => {
    // TODO: Enviar para serviço de análise e redirecionar para resultado
    console.log('Nova análise para:', url);

    const analysisId = Date.now();
    navigate(`/result/${analysisId}`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Nova Análise</h2>
        <p className="text-gray-600">Insira a URL do site que pretende analisar</p>
      </div>

      <AnalysisForm onSubmit={handleSubmit} />

      <div className="mt-12 bg-blue-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">O que analisamos</h3>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>✓ Performance e velocidade</li>
          <li>✓ SEO e acessibilidade</li>
          <li>✓ Segurança e SSL</li>
          <li>✓ Mobile responsiveness</li>
          <li>✓ Qualidade de código</li>
        </ul>
      </div>
    </div>
  );
}
