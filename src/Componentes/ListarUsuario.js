import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ListarUsuario() {
  const [usuarios, setUsuarios] = useState([]);

  const obtenerUsuarios = async () => {
    const res = await axios.get('http://localhost:3000/usuarios');
    setUsuarios(res.data);
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Correo</th>
            <th>Dirección</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.telefono}</td>
              <td>{u.correo}</td>
              <td>{u.direccion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListarUsuario;
