import React, { useState } from 'react';
import axios from 'axios';

function CrearUsuario() {
  const [form, setForm] = useState({ nombre: '', telefono: '', correo: '', direccion: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:3000/usuarios', form);
    alert('✅ Usuario creado correctamente');
    setForm({ nombre: '', telefono: '', correo: '', direccion: '' });
  };

  return (
    <div>
      <h2>Crear Usuario</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} />
        <input name="correo" placeholder="Correo" value={form.correo} onChange={handleChange} />
        <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} />
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default CrearUsuario;
