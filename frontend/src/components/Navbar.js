import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <div className="flex space-x-4">
            <Link to="/" className="flex items-center py-5 px-2 text-blue-600 font-bold">Talrn</Link>
          </div>
          <div className="flex items-center space-x-1">
            <Link to="/join" className="py-2 px-3 bg-blue-600 text-white rounded">Join</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
