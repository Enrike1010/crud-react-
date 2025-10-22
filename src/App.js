import React from 'react';
import './App.css';
import CrearUsuario from './Componentes/CrearUsuario';
import ListarUsuario from './Componentes/ListarUsuario';
import ActualizarUsuario from './Componentes/ActualizarUsuario';
import EliminarUsuario from './Componentes/EliminarUsuario';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>CRUD de Usuarios (React + Node + MySQL)</h1>
      <CrearUsuario />
      <hr />
      <ListarUsuario />
      <hr />
      <ActualizarUsuario />
      <hr />
      <EliminarUsuario />
    </div>
  );
}

export default App;
