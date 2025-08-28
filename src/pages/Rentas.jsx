import { useEffect, useState } from 'react';
import { getRentas, createRenta } from '../services/api';

import { useEffect, useState } from 'react';
import { getRentas, createRenta } from '../services/api';

export default function Rentas({ token, userId }) {
  const [rentas, setRentas] = useState([]);
  const [form, setForm] = useState({ clienteId: userId || '', carroId: '', fechaInicio: '', fechaFin: '', costo: '' });

  useEffect(() => {
    if (token) {
      getRentas(token).then(setRentas);
    }
  }, [token]);

  useEffect(() => {
    setForm(f => ({ ...f, clienteId: userId || '' }));
  }, [userId]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await createRenta(form, token);
    setRentas([...rentas, res]);
    setForm({ clienteId: userId || '', carroId: '', fechaInicio: '', fechaFin: '', costo: '' });
  };

  return (
    <div>
      <h2>Rentas</h2>
      <form onSubmit={handleSubmit}>
        {/* El campo clienteId se llena automáticamente y está oculto */}
        <input name="carroId" placeholder="ID Carro" value={form.carroId} onChange={handleChange} />
        <input name="fechaInicio" type="date" value={form.fechaInicio} onChange={handleChange} />
        <input name="fechaFin" type="date" value={form.fechaFin} onChange={handleChange} />
        <input name="costo" placeholder="Costo" value={form.costo} onChange={handleChange} />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {rentas.map(r => (
          <li key={r._id}>
            Cliente: {typeof r.clienteId === 'object' ? r.clienteId._id || 'Sin ID' : r.clienteId} |
            Carro: {typeof r.carroId === 'object' ? r.carroId._id || 'Sin ID' : r.carroId} |
            {r.fechaInicio} - {r.fechaFin} | ${r.costo}
          </li>
        ))}
      </ul>
    </div>
  );
}
