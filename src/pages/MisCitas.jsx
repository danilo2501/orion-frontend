import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

const estadoConfig = {
  pendiente:   { color: 'text-yellow-500',  border: 'border-yellow-500/30', label: 'Pendiente' },
  confirmada:  { color: 'text-green-400',   border: 'border-green-400/30',  label: 'Confirmada' },
  cancelada:   { color: 'text-red-400',     border: 'border-red-400/30',    label: 'Cancelada' },
  completada:  { color: 'text-gray-500',    border: 'border-gray-500/30',   label: 'Completada' },
};

export default function MisCitas() {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/appointments/mis-citas')
      .then(r => setCitas(r.data))
      .finally(() => setLoading(false));
  }, []);

  const cancelar = async (id) => {
    if (!confirm('¿Seguro que deseas cancelar esta cita?')) return;
    try {
      await API.put(`/appointments/${id}/cancelar`);
      setCitas(citas.map(c => c._id === id ? {...c, estado: 'cancelada'} : c));
    } catch {
      alert('No se pudo cancelar la cita');
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <p className="text-gold text-xs tracking-widest">Cargando...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark px-10 py-16">
      <p className="section-tag">Mi cuenta</p>
      <h1 className="section-title">Mis Citas</h1>

      {citas.length === 0 ? (
        <div className="text-center py-20 border border-gold/10 rounded-sm">
          <p className="text-gray-600 text-sm tracking-widest mb-6">No tienes citas agendadas</p>
          <Link to="/agendar" className="btn-gold">Agendar ahora</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {citas.map((c) => {
            const config = estadoConfig[c.estado] || estadoConfig.pendiente;
            return (
              <div key={c._id} className="bg-dark-2 border border-gold/10 rounded-sm p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-gold/20 transition-all">
                <div className="flex-1">
                  <h3 className="text-white text-sm tracking-widest uppercase mb-2">
                    {c.servicio?.nombre}
                  </h3>
                  <p className="text-gray-500 text-xs tracking-widest mb-1">
                    {new Date(c.fecha).toLocaleDateString('es-CO', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })} — {c.hora}
                  </p>
                  {c.notas && (
                    <p className="text-gray-700 text-xs mt-2 italic">{c.notas}</p>
                  )}
                </div>
                <div className="flex gap-3 items-center">
                  <span className={`${config.color} border ${config.border} px-3 py-1 text-xs tracking-widest uppercase`}>
                    {config.label}
                  </span>
                  {c.estado === 'pendiente' && (
                    <button onClick={() => cancelar(c._id)} className="btn-outline py-1 px-4 text-xs">
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}