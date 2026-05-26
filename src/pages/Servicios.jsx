import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

export default function Servicios() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/services')
      .then(r => {
        const unicos = r.data.filter((s, i, arr) =>
          arr.findIndex(x => x.nombre === s.nombre) === i
        );
        setServicios(unicos);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAgendar = (servicio) => {
    if (!user) {
      navigate('/login', { state: { redirect: '/agendar', servicioId: servicio._id, servicioNombre: servicio.nombre } });
    } else {
      navigate('/agendar', { state: { servicioId: servicio._id, servicioNombre: servicio.nombre } });
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <p className="text-gold text-xs tracking-widest animate-pulse">Cargando servicios...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark px-6 md:px-16 py-16">
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 text-xs tracking-widest uppercase mb-10 hover:text-gold transition-colors">
        ← Regresar
      </button>

      <p className="section-tag">Orion Barber</p>
      <h1 className="text-white text-4xl font-light tracking-widest mb-2">Nuestros</h1>
      <h2 className="text-gold text-4xl font-black tracking-widest mb-12">Servicios</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicios.map((s) => (
          <div key={s._id} className="bg-dark-2 border border-gold/10 rounded-sm p-8 flex flex-col justify-between hover:border-gold/30 transition-all duration-300 group">
            <div>
              <div className="w-8 h-px bg-gold mb-6 group-hover:w-16 transition-all duration-300"></div>
              <h3 className="text-white text-sm tracking-widest uppercase mb-3">{s.nombre}</h3>
              <p className="text-gray-600 text-xs leading-relaxed mb-8">{s.descripcion}</p>
            </div>
            <div>
              <div className="flex justify-between items-center mb-6 border-t border-gold/10 pt-6">
                <span className="text-gold text-2xl font-bold">${s.precio?.toLocaleString()}</span>
                <span className="text-gray-600 text-xs border border-gray-800 px-3 py-1 tracking-widest">
                  {s.duracion} min
                </span>
              </div>
              <button onClick={() => handleAgendar(s)}
                className="btn-gold w-full py-3 text-xs">
                {user ? 'Agendar este servicio' : 'Iniciar sesión para agendar'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}