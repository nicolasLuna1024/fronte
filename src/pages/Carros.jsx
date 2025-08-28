import { useEffect, useState } from 'react';
import { getCarros, createCarro } from '../services/api';

export default function Carros({ token }) {
  const [carros, setCarros] = useState([]);
  const [form, setForm] = useState({ marca: '', modelo: '', año: '', matricula: '', disponible: true });

  useEffect(() => {
    if (token) {
      getCarros(token).then(setCarros);
    }
  }, [token]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await createCarro(form, token);
    setCarros([...carros, res]);
    setForm({ marca: '', modelo: '', año: '', matricula: '', disponible: true });
  };

  return (
    <div>
      <h2>Carros</h2>
      <form onSubmit={handleSubmit}>
        <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} />
        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} />
        <input name="año" placeholder="Año" value={form.año} onChange={handleChange} />
        <input name="matricula" placeholder="Matrícula" value={form.matricula} onChange={handleChange} />
        <label>
          Disponible
          <input name="disponible" type="checkbox" checked={form.disponible} onChange={e => setForm({ ...form, disponible: e.target.checked })} />
        </label>
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {carros.map(c => (
          <li key={c._id}>{c.marca} {c.modelo} - {c.matricula} ({c.disponible ? 'Disponible' : 'No disponible'})</li>
        ))}
      </ul>
    </div>
  );
}
