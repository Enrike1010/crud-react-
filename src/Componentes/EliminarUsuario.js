import React, { useState } from 'react';
import axios from 'axios';

function EliminarUsuario() {
  const [id, setId] = useState('');

  const handleDelete = async e => {
    e.preventDefault();
    await axios.delete(`http://localhost:3000/usuarios/${id}`);
    alert('🗑️ Usuario eliminado correctamente');
    setId('');
  };

  return (
    <div>
      <h2>Eliminar Usuario</h2>
      <form onSubmit={handleDelete}>
        <input placeholder="ID del usuario a eliminar" value={id} onChange={e => setId(e.target.value)} required />
        <button type="submit">Eliminar</button>
      </form>
    </div>
  );
}

export default EliminarUsuario;
