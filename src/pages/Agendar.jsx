import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

export default function Agendar() {
  const location = useLocation();
  const navigate = useNavigate();
  const fechaInputRef = useRef(null);
  const { user, logout } = useAuth();
  const [servicios, setServicios] = useState([]);
  const [form, setForm] = useState({
    servicio: location.state?.servicioId || '',
    fecha: '',
    hora: '',
    notas: ''
  });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get('/services').then(r => {
      const unicos = r.data.filter((s, i, arr) =>
        arr.findIndex(x => x.nombre === s.nombre) === i
      );
      setServicios(unicos);
    });
  }, []);

  useEffect(() => {
    if (!user && !localStorage.getItem('token')) {
      navigate('/login', {
        replace: true,
        state: {
          redirect: '/agendar',
          servicioId: location.state?.servicioId,
          servicioNombre: location.state?.servicioNombre
        }
      });
    }
  }, [user, navigate, location.state]);

  const horas = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];
  const today = new Date().toISOString().split('T')[0];

  const openDatePicker = () => {
    const input = fechaInputRef.current;
    if (!input) return;

    if (typeof input.showPicker === 'function') {
      input.showPicker();
      return;
    }

    input.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    if (!user && !localStorage.getItem('token')) {
      navigate('/login', {
        state: {
          redirect: '/agendar',
          servicioId: form.servicio || location.state?.servicioId,
          servicioNombre: location.state?.servicioNombre
        }
      });
      return;
    }

    setLoading(true);
    try {
      await API.post('/appointments', form);
      setMsg('Cita agendada exitosamente.');
      setTimeout(() => navigate('/mis-citas'), 2000);
    } catch (err) {
      if ([401, 403].includes(err.response?.status)) {
        logout();
        navigate('/login', {
          state: {
            redirect: '/agendar',
            servicioId: form.servicio,
            servicioNombre: location.state?.servicioNombre
          }
        });
        return;
      }

      setError(err.response?.data?.error || err.response?.data?.msg || 'Error al agendar la cita');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark px-6 md:px-16 py-16 flex flex-col items-center">
      <div className="w-full max-w-lg">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 text-xs tracking-widest uppercase mb-10 hover:text-gold transition-colors">
          Regresar
        </button>

        <p className="section-tag">Orion Barber</p>
        <h1 className="text-white text-4xl font-light tracking-widest mb-2">Agendar</h1>
        <h2 className="text-gold text-4xl font-black tracking-widest mb-12">Tu Cita</h2>

        {location.state?.servicioNombre && (
          <div className="border border-gold/20 px-5 py-3 mb-8 flex justify-between items-center">
            <span className="text-gray-500 text-xs tracking-widest uppercase">Servicio seleccionado</span>
            <span className="text-gold text-xs tracking-widest uppercase">{location.state.servicioNombre}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-dark-2 border border-gold/20 rounded-sm p-10">
          <div className="mb-5">
            <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Servicio</label>
            <select value={form.servicio} onChange={e => setForm({...form, servicio: e.target.value})} required>
              <option value="">Selecciona un servicio</option>
              {servicios.map(s => (
                <option key={s._id} value={s._id}>
                  {s.nombre} - ${s.precio?.toLocaleString()} ({s.duracion} min)
                </option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Fecha</label>
            <input
              ref={fechaInputRef}
              type="date"
              value={form.fecha}
              min={today}
              className="cursor-pointer"
              onClick={openDatePicker}
              onChange={e => setForm({...form, fecha: e.target.value})}
              required
            />
          </div>

          <div className="mb-5">
            <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Hora</label>
            <select value={form.hora} onChange={e => setForm({...form, hora: e.target.value})} required>
              <option value="">Selecciona una hora</option>
              {horas.map(h => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>

          <div className="mb-8">
            <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Notas adicionales</label>
            <textarea
              value={form.notas}
              onChange={e => setForm({...form, notas: e.target.value})}
              placeholder="Alguna indicacion especial..."
              rows={3}
            />
          </div>

          {msg && <p className="text-green-400 text-xs text-center mb-4 tracking-wide">{msg}</p>}
          {error && <p className="text-red-400 text-xs text-center mb-4 tracking-wide">{error}</p>}

          <button type="submit" className="btn-gold w-full py-4" disabled={loading}>
            {loading ? 'Agendando...' : 'Confirmar cita'}
          </button>
        </form>
      </div>
    </div>
  );
}
