import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import NewAnalysis from './pages/NewAnalysis';
import Result from './pages/Result';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new" element={<NewAnalysis />} />
            <Route path="/result/:id" element={<Result />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-white text-center py-4 mt-12">
          <p className="text-sm">© 2026 AI Site Validator. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
