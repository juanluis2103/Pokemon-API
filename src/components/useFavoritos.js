import { useEffect, useState } from "react";

const CLAVE = "pokedex-favoritos";

// Favoritos persistidos en localStorage
export const useFavoritos = () => {
  const [favoritos, setFavoritos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(favoritos));
  }, [favoritos]);

  const toggleFavorito = (nombre) =>
    setFavoritos((prev) =>
      prev.includes(nombre) ? prev.filter((n) => n !== nombre) : [...prev, nombre]
    );

  return { favoritos, toggleFavorito };
};
