import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'text-gold' : 'text-gray-500 hover:text-gold';

  return (
    <nav className="bg-dark border-b border-gold/20 px-6 md:px-10 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-gold text-xl font-black tracking-widest2">
        ORIÓN
      </Link>

      <div className="hidden md:flex gap-8 items-center">
        <Link to="/" className={`text-xs tracking-widest uppercase transition-colors ${isActive('/')}`}>Inicio</Link>
        <Link to="/servicios" className={`text-xs tracking-widest uppercase transition-colors ${isActive('/servicios')}`}>Servicios</Link>
        <Link to="/productos" className={`text-xs tracking-widest uppercase transition-colors ${isActive('/productos')}`}>Productos</Link>
        {user && <Link to="/mis-citas" className={`text-xs tracking-widest uppercase transition-colors ${isActive('/mis-citas')}`}>Mis citas</Link>}
      </div>

      <div className="flex gap-3 items-center">
        {user ? (
          <>
            <span className="text-gold text-xs tracking-widest hidden md:block border border-gold/20 px-3 py-1">
              {user.nombre}
            </span>
            <Link to="/agendar" className="btn-gold py-2 px-4 text-xs hidden md:block">
              Agendar
            </Link>
            <button onClick={handleLogout} className="btn-outline py-2 px-4 text-xs">
              Salir
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-gold py-2 px-4 text-xs">
            Ingresar
          </Link>
        )}
      </div>
    </nav>
  );
}