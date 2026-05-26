import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

export default function Login() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirect = location.state?.redirect || '/';
  const servicioId = location.state?.servicioId;
  const servicioNombre = location.state?.servicioNombre;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (tab === 'login') {
        const { data } = await API.post('/auth/login', {
          email: form.email,
          password: form.password
        });

        login(data.user, data.token);

        if (servicioId) {
          navigate('/agendar', { state: { servicioId, servicioNombre } });
        } else {
          navigate(redirect);
        }
      } else {
        await API.post('/auth/register', form);
        setSuccess('Registro exitoso. Ahora inicia sesion.');
        setTab('login');
        setForm({ nombre: '', email: '', password: '' });
      }
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.msg || 'Error al procesar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 text-xs tracking-widest uppercase mb-8 hover:text-gold transition-colors">
          Regresar
        </button>

        <div className="text-center mb-10">
          <h1 className="text-gold text-4xl font-black tracking-widest2 mb-2">ORION</h1>
          <p className="text-gray-600 text-xs tracking-widest uppercase">Barber Studio</p>
          {servicioNombre && (
            <div className="mt-4 border border-gold/20 px-4 py-2 text-xs text-gold tracking-widest">
              Agendaras: {servicioNombre}
            </div>
          )}
        </div>

        <div className="bg-dark-2 border border-gold/20 rounded-sm p-10">
          <div className="flex border-b border-gold/10 mb-8">
            {['login', 'register'].map((t) => (
              <button key={t} type="button" onClick={() => { setTab(t); setError(''); setSuccess(''); }}
                className={`flex-1 pb-3 text-xs tracking-widest uppercase transition-all border-b-2 ${
                  tab === t ? 'text-gold border-gold' : 'text-gray-600 border-transparent hover:text-gray-400'
                }`}>
                {t === 'login' ? 'Iniciar sesion' : 'Registrarse'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {tab === 'register' && (
              <div className="mb-5">
                <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Nombre completo</label>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre completo"
                  required
                />
              </div>
            )}
            <div className="mb-5">
              <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Correo electronico</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">Contrasena</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                required
              />
            </div>

            {error && <p className="text-red-400 text-xs text-center mb-4 tracking-wide">{error}</p>}
            {success && <p className="text-green-400 text-xs text-center mb-4 tracking-wide">{success}</p>}

            <button type="submit" className="btn-gold w-full py-4" disabled={loading}>
              {loading ? 'Cargando...' : tab === 'login' ? 'Ingresar' : 'Crear cuenta'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
