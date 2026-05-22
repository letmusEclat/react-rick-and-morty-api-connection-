import React, { createContext, useState, useContext } from 'react';

// 1. Crear el contexto con un valor inicial nulo
const PerfilContext = createContext(null);

// 2. Crear el componente Provider
export function PerfilProvider({ children }) {
  // Estado inicial del objeto perfil
  const [perfil, setPerfil] = useState({
    name: 'Rick Sanchez',
    imageUrl: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    imageSize: 250 // en píxeles
  });

  // Función para actualizar propiedades individuales o de todo el objeto
  const actualizarPerfil = (nuevosDatos) => {
    setPerfil((prevPerfil) => ({
      ...prevPerfil,
      ...nuevosDatos
    }));
  };

  return (
    <PerfilContext.Provider value={{ perfil, actualizarPerfil }}>
      {children}
    </PerfilContext.Provider>
  );
}

// 3. Crear un hook personalizado para consumir el contexto
export function usePerfil() {
  const context = useContext(PerfilContext);
  if (!context) {
    throw new Error('usePerfil debe ser utilizado dentro de un PerfilProvider');
  }
  return context;
}