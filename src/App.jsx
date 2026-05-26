import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Servicios from './pages/Servicios';
import Productos from './pages/Productos';
import Agendar from './pages/Agendar';
import MisCitas from './pages/MisCitas';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/agendar" element={<Agendar />} />
          <Route path="/mis-citas" element={<MisCitas />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;