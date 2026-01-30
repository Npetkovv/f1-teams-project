import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-red-600 text-white shadow-md p-4 mb-8">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-black italic tracking-tighter">F1 PORTAL</h1>
        <div className="space-x-6 font-semibold">
          <Link to="/" className="hover:text-gray-200 transition">Отбори</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;