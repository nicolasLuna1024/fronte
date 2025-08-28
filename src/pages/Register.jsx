import { useState } from 'react';
import { register } from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ username: '', password: '', rol: '' });
  const [msg, setMsg] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await register(form);
    setMsg(res.message || 'Usuario registrado');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro</h2>
      <input name="username" placeholder="Usuario" value={form.username} onChange={handleChange} />
      <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} />
      <input name="rol" placeholder="Rol" value={form.rol} onChange={handleChange} />
      <button type="submit">Registrar</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}
