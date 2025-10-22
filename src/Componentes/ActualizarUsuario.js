import React, { useState } from 'react';
import axios from 'axios';

function ActualizarUsuario() {
  const [id, setId] = useState('');
  const [form, setForm] = useState({ nombre: '', telefono: '', correo: '', direccion: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async e => {
    e.preventDefault();
    await axios.put(`http://localhost:3000/usuarios/${id}`, form);
    alert('✏️ Usuario actualizado correctamente');
    setId('');
    setForm({ nombre: '', telefono: '', correo: '', direccion: '' });
  };

  return (
    <div>
      <h2>Actualizar Usuario</h2>
      <form onSubmit={handleUpdate}>
        <input placeholder="ID del usuario" value={id} onChange={e => setId(e.target.value)} required />
        <input name="nombre" placeholder="Nuevo nombre" value={form.nombre} onChange={handleChange} />
        <input name="telefono" placeholder="Nuevo teléfono" value={form.telefono} onChange={handleChange} />
        <input name="correo" placeholder="Nuevo correo" value={form.correo} onChange={handleChange} />
        <input name="direccion" placeholder="Nueva dirección" value={form.direccion} onChange={handleChange} />
        <button type="submit">Actualizar</button>
      </form>
    </div>
  );
}

export default ActualizarUsuario;
