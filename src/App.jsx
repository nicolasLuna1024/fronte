
import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Clientes from './pages/Clientes';
import Carros from './pages/Carros';
import Rentas from './pages/Rentas';

export default function App() {
  const [token, setToken] = useState('');
  const [userId, setUserId] = useState('');
  const [page, setPage] = useState('login');

  if (!token) {
    return (
      <div>
        <nav>
          <button onClick={() => setPage('login')}>Login</button>
          <button onClick={() => setPage('register')}>Registro</button>
        </nav>
        {page === 'login' && <Login setToken={setToken} setUserId={setUserId} />}
        {page === 'register' && <Register />}
      </div>
    );
  }

  return (
    <div>
      <nav>
        <button onClick={() => setPage('clientes')}>Clientes</button>
        <button onClick={() => setPage('carros')}>Carros</button>
        <button onClick={() => setPage('rentas')}>Rentas</button>
        <button onClick={() => { setToken(''); setUserId(''); setPage('login'); }}>Cerrar sesión</button>
      </nav>
      {page === 'clientes' && <Clientes token={token} />}
      {page === 'carros' && <Carros token={token} />}
      {page === 'rentas' && <Rentas token={token} userId={userId} />}
    </div>
  );
}
