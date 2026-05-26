import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import API from '../services/api';

const getProductImageSrc = (imagen) => {
  if (!imagen) return null;
  if (imagen.startsWith('/')) return imagen;
  if (imagen.includes('images/') || imagen.includes('productos/')) return `/${imagen}`;
  return `/images/${imagen}`;
};

export default function Home() {
  const { user } = useAuth();
  const [servicios, setServicios] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    API.get('/services').then(r => setServicios(r.data.slice(0, 3)));
    API.get('/products').then(r => setProductos(r.data.slice(0, 3)));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-10 border-b border-gold/10">
        <p className="text-gold text-xs tracking-widest uppercase mb-6">Bienvenido a</p>
        <h1 className="text-8xl font-black tracking-widest3 text-white mb-2">ORION</h1>
        <h2 className="text-2xl font-light tracking-widest2 text-gold mb-6">BARBER</h2>
        <div className="w-16 h-px bg-gold mx-auto mb-6"></div>
        <p className="text-gray-500 text-sm tracking-widest mb-12">
          Estilo - Precision - Elegancia
        </p>
        <div className="flex gap-4">
          {user ? (
            <Link to="/agendar" className="btn-gold">Agendar cita</Link>
          ) : (
            <>
              <Link to="/login" className="btn-gold">Agendar cita</Link>
              <Link to="/login" className="btn-outline">Iniciar sesion</Link>
            </>
          )}
        </div>
      </section>

      {/* Servicios destacados */}
      <section className="py-20 px-10 border-b border-gold/10">
        <p className="section-tag">Nuestros servicios</p>
        <h2 className="section-title">Lo que ofrecemos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {servicios.map((s) => (
            <div key={s._id} className="card-dark">
              <div className="w-10 h-px bg-gold mb-5"></div>
              <h3 className="text-white text-sm tracking-widest uppercase mb-2">{s.nombre}</h3>
              <p className="text-gray-600 text-xs mb-6">{s.descripcion}</p>
              <div className="flex justify-between items-center">
                <span className="text-gold text-xl font-bold">${s.precio?.toLocaleString()}</span>
                <span className="text-gray-600 text-xs border border-gray-800 px-3 py-1">{s.duracion} min</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/servicios" className="btn-outline">Ver todos los servicios</Link>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="py-20 px-10 border-b border-gold/10">
        <p className="section-tag">Productos</p>
        <h2 className="section-title">Nuestra linea</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {productos.map((p) => {
            const imageSrc = getProductImageSrc(p.imagen);

            return (
              <div key={p._id} className="card-dark text-center group">
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={p.nombre}
                    className="w-full aspect-square object-cover border border-gold/20 rounded-sm mb-5 group-hover:border-gold/40 transition-colors"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <div className="w-full aspect-square bg-gold/5 border border-gold/20 rounded-sm mb-5 flex items-center justify-center text-gold text-4xl">
                    {p.nombre?.charAt(0)}
                  </div>
                )}
                <h3 className="text-white text-sm tracking-widest uppercase mb-2">{p.nombre}</h3>
                <p className="text-gray-600 text-xs mb-4">{p.descripcion}</p>
                <span className="text-gold text-lg font-bold">${p.precio?.toLocaleString()}</span>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-10">
          <Link to="/productos" className="btn-outline">Ver todos los productos</Link>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 px-10 text-center bg-dark-2">
        <div className="w-16 h-px bg-gold mx-auto mb-8"></div>
        <p className="section-tag">Listo para tu cambio?</p>
        <h2 className="text-4xl font-black tracking-widest text-white mb-6">AGENDA TU CITA</h2>
        <p className="text-gray-500 text-sm mb-10 tracking-widest">Reserva tu espacio con los mejores</p>
        {user ? (
          <Link to="/agendar" className="btn-gold">Agendar ahora</Link>
        ) : (
          <Link to="/login" className="btn-gold">Crear cuenta gratis</Link>
        )}
      </section>
    </div>
  );
}
