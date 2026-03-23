# AI Site Validator

Uma ferramenta de análise de sites alimentada por IA. Valida performance, SEO, acessibilidade e qualidade de código.

## 🛠 Tech Stack

- **React 19** - UI Framework
- **Vite 8** - Build tool & dev server
- **React Router DOM 7** - Client-side routing
- **Tailwind CSS 4** - Styling
- **ESLint 9** - Code quality

## 📁 Project Structure

```
src/
├── components/           # Componentes reutilizáveis
│   ├── Header.jsx       # Navegação principal
│   ├── AnalysisForm.jsx # Input de URL
│   ├── AnalysisTable.jsx # Tabela de métricas
│   ├── ScoreDisplay.jsx  # Card de score
│   └── RecommendationsList.jsx # Lista de recomendações
├── pages/               # Páginas/Routes
│   ├── Dashboard.jsx    # Home com histórico
│   ├── NewAnalysis.jsx  # Nova análise
│   └── Result.jsx       # Resultado detalhado
├── services/            # Integração com API
│   └── apiService.js    # Chamadas HTTP
├── App.jsx              # Router setup
└── main.jsx             # Entry point
```

## 🚀 Getting Started

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```
Abre em `http://localhost:5173`

### Build
```bash
npm run build
```

### Lint
```bash
npm run lint
```

## 📝 Rotas

- `/` - Dashboard (histórico de análises)
- `/new` - Nova análise
- `/result/:id` - Resultado detalhado

## 🔗 API Integration

O `src/services/apiService.js` contém as funções para chamar o backend:

- `analyzeWebsite(url)` - Inicia uma nova análise
- `getAnalysisHistory()` - Busca histórico
- `getAnalysisResult(id)` - Detalhes de uma análise

**Configuração de URL:**
Criar um ficheiro `.env` na raiz:
```
VITE_API_URL=http://localhost:3000/api
```

## 📋 TODO para Estagiários

- [ ] Implementar integração real com API
- [ ] Adicionar estado global (Context API ou Zustand)
- [ ] Criar componentes de loading/error
- [ ] Adicionar validação de formulários
- [ ] Implementar export de resultados (PDF/CSV)
- [ ] Adicionar testes unitários
- [ ] Melhorar responsividade mobile

## 📚 Recursos

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
