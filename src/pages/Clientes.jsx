import { useEffect, useState } from 'react';
import { getClientes, createCliente } from '../services/api';

export default function Clientes({ token }) {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', licenciaConducir: '', telefono: '' });

  useEffect(() => {
    if (token) {
      getClientes(token).then(setClientes);
    }
  }, [token]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await createCliente(form, token);
    setClientes([...clientes, res]);
    setForm({ nombre: '', apellido: '', email: '', licenciaConducir: '', telefono: '' });
  };

  return (
    <div>
      <h2>Clientes</h2>
  {/* El usuario no puede agregar clientes desde aquí */}
  <p>Solo los administradores pueden agregar clientes.</p>
      <ul>
        {clientes.map(c => (
          <li key={c._id}>{c.nombre} {c.apellido} - {c.email}</li>
        ))}
      </ul>
    </div>
  );
}
