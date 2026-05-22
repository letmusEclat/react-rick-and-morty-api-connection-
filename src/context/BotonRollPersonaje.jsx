import React, { useState } from 'react';
import { usePerfil } from '../context/PerfilContext';

function BotonRollPersonaje() {
  // 1.función para actualizar el estado global del perfil
  const { actualizarPerfil } = usePerfil();

  // Estado local para deshabilitar el botón la descarga
  const [cargando, setCargando] = useState(false);

  const buscarPersonajeAleatorio = async () => {
    setCargando(true);
    const totalPersonajes = 826;
    const idAleatorio = Math.floor(Math.random() * totalPersonajes) + 1;

    try {
      // 2. Petición HTTP a la API externa
      const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);

      if (!respuesta.ok) {
        throw new Error('Error al conectar a la API');
      }

      const datosPersonaje = await respuesta.json();

      // 3. Mapeamos los datos de la API a la estructura del contexto global
      actualizarPerfil({
        name: datosPersonaje.name,
        imageUrl: datosPersonaje.image
        // El tamaño de la imagen se conserva intacto porel operador spread del contexto
      });

    } catch (error) {
      console.error("Error obteniendo el personaje:", error);
      alert("No se pudo obtener el personaje. Inténtalo de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <button
      onClick={buscarPersonajeAleatorio}
      disabled={cargando}
    >
      {cargando ? 'Cargando...' : 'Roll Personaje'}
    </button>
  );
}

export default BotonRollPersonaje;