import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [verCarrito, setVerCarrito] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/products')
      .then(r => setProductos(r.data))
      .finally(() => setLoading(false));
  }, []);

  const agregarAlCarrito = (producto) => {
    if (!user) {
      navigate('/login', { state: { redirect: '/productos' } });
      return;
    }
    setCarrito(prev => {
      const existe = prev.find(p => p._id === producto._id);
      if (existe) {
        return prev.map(p => p._id === producto._id ? { ...p, cantidad: p.cantidad + 1 } : p);
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const quitarDelCarrito = (id) => {
    setCarrito(prev => prev.filter(p => p._id !== id));
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito(prev => prev
      .map(p => p._id === id ? { ...p, cantidad: p.cantidad + delta } : p)
      .filter(p => p.cantidad > 0)
    );
  };

  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  const totalItems = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  const iconos = ['🧴', '✂️', '🧼', '💈', '🪒', '🧖'];

  if (loading) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <p className="text-gold text-xs tracking-widest animate-pulse">Cargando productos...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark px-6 md:px-16 py-16">

      <div className="flex items-center justify-between mb-10">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 text-xs tracking-widest uppercase hover:text-gold transition-colors">
          ← Regresar
        </button>
        <button onClick={() => setVerCarrito(!verCarrito)}
          className="relative flex items-center gap-2 text-gold text-xs tracking-widest uppercase border border-gold/30 px-4 py-2 hover:border-gold transition-colors">
          🛒 Carrito
          {totalItems > 0 && (
            <span className="bg-gold text-dark text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      <p className="section-tag">Orion Barber</p>
      <h1 className="text-white text-4xl font-light tracking-widest mb-2">Nuestros</h1>
      <h2 className="text-gold text-4xl font-black tracking-widest mb-12">Productos</h2>

      {verCarrito && carrito.length > 0 && (
        <div className="bg-dark-2 border border-gold/20 rounded-sm p-8 mb-12">
          <h3 className="text-gold text-xs tracking-widest uppercase mb-6">Tu carrito</h3>
          <div className="flex flex-col gap-4">
            {carrito.map((p) => (
              <div key={p._id} className="flex justify-between items-center border-b border-gold/10 pb-4">
                <div>
                  <p className="text-white text-sm tracking-widest">{p.nombre}</p>
                  <p className="text-gold text-xs">${p.precio?.toLocaleString()} c/u</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => cambiarCantidad(p._id, -1)}
                    className="w-7 h-7 border border-gold/30 text-gold hover:border-gold transition-colors text-sm">
                    −
                  </button>
                  <span className="text-white text-sm w-4 text-center">{p.cantidad}</span>
                  <button onClick={() => cambiarCantidad(p._id, 1)}
                    className="w-7 h-7 border border-gold/30 text-gold hover:border-gold transition-colors text-sm">
                    +
                  </button>
                  <button onClick={() => quitarDelCarrito(p._id)}
                    className="text-gray-600 hover:text-red-400 text-xs ml-2 transition-colors">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gold/20">
            <span className="text-gray-500 text-xs tracking-widest uppercase">Total</span>
            <span className="text-gold text-2xl font-bold">${total.toLocaleString()}</span>
          </div>
          <button className="btn-gold w-full py-3 mt-6 text-xs">
            Confirmar pedido
          </button>
        </div>
      )}

      {verCarrito && carrito.length === 0 && (
        <div className="bg-dark-2 border border-gold/10 rounded-sm p-8 mb-12 text-center">
          <p className="text-gray-600 text-xs tracking-widest">Tu carrito está vacío</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {productos.map((p, i) => {
          const enCarrito = carrito.find(c => c._id === p._id);
          const imageSrc = p.imagen
            ? p.imagen.startsWith('/')
              ? p.imagen
              : p.imagen.includes('images/') || p.imagen.includes('productos/')
                ? `/${p.imagen}`
                : `/images/${p.imagen}`
            : null;
          return (
            <div key={p._id} className="bg-dark-2 border border-gold/10 rounded-sm p-6 flex flex-col justify-between hover:border-gold/30 transition-all duration-300 group">
              <div className="text-center mb-4">
                {imageSrc ? (
                  <img 
                    src={imageSrc} 
                    alt={p.nombre}
                    className="w-48 h-48 object-cover border border-gold/30 rounded-sm mx-auto mb-4 group-hover:border-gold transition-colors"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <div className="w-48 h-48 bg-gold/5 border border-gold/30 rounded-sm mx-auto mb-4 flex items-center justify-center text-6xl group-hover:bg-gold/10 transition-all">
                    {iconos[i % iconos.length]}
                  </div>
                )}
                <h3 className="text-white text-sm tracking-widest uppercase mb-2">{p.nombre}</h3>
                <p className="text-gray-600 text-xs leading-relaxed mb-4">{p.descripcion}</p>
              </div>
              <div>
                <div className="flex justify-between items-center border-t border-gold/10 pt-4 mb-4">
                  <span className="text-gold text-xl font-bold">${p.precio?.toLocaleString()}</span>
                  <span className="text-gray-700 text-xs tracking-widest">
                    Stock: {p.stock}
                  </span>
                </div>
                <button onClick={() => agregarAlCarrito(p)}
                  className={`w-full py-3 text-xs tracking-widest uppercase transition-all ${
                    enCarrito
                      ? 'bg-gold/20 border border-gold text-gold'
                      : 'btn-gold'
                  }`}>
                  {enCarrito ? `En carrito (${enCarrito.cantidad})` : 'Agregar al carrito'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}