import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:opacity-90 transition">
          AI Site Validator
        </Link>
        <nav className="flex gap-6">
          <Link to="/" className="hover:opacity-90 transition text-sm font-medium">
            Dashboard
          </Link>
          <Link to="/new" className="hover:opacity-90 transition text-sm font-medium">
            Nova Análise
          </Link>
        </nav>
      </div>
    </header>
  );
}
