// Serviço de API para comunicação com backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const analyzeWebsite = async (url) => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao analisar website:', error);
    throw error;
  }
};

export const getAnalysisHistory = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyses`);

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    throw error;
  }
};

export const getAnalysisResult = async (analysisId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyses/${analysisId}`);

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar resultado:', error);
    throw error;
  }
};
