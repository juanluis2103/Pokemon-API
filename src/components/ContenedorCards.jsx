import React from 'react'
import { PokeCard } from './PokeCard'

export const ContenedorCards = ({ results, favoritos, onToggleFavorito, onAbrir }) => {
  if (!results.length) {
    return (
      <p className="sin-resultados">
        No se encontró ningún pokémon con esos filtros 😢
      </p>
    )
  }

  return (
    <ul className="grid-cards">
      {results.map((p, i) => (
        <li key={p.name} style={{ '--i': i % 24 }}>
          <PokeCard
            url={p.url}
            esFavorito={favoritos.includes(p.name)}
            onToggleFavorito={onToggleFavorito}
            onAbrir={onAbrir}
          />
        </li>
      ))}
    </ul>
  )
}
