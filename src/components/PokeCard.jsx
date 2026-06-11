import React, { useRef } from 'react'
import { useFetch } from './UseFetch'
import { colorDeTipo, nombreDeTipo } from './tipos'

const MAX_TILT = 14 // grados máximos de inclinación 3D

export const PokeCard = ({ url, esFavorito, onToggleFavorito, onAbrir }) => {
    const { cargando, data, error } = useFetch(url)
    const cardRef = useRef(null)

    // Tilt 3D: la card se inclina siguiendo el mouse
    const handleMouseMove = (e) => {
        const card = cardRef.current
        if (!card) return
        const rect = card.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        card.style.setProperty('--rx', `${(-y * MAX_TILT).toFixed(2)}deg`)
        card.style.setProperty('--ry', `${(x * MAX_TILT).toFixed(2)}deg`)
        card.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
        card.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
    }

    const handleMouseLeave = () => {
        const card = cardRef.current
        if (!card) return
        card.style.setProperty('--rx', '0deg')
        card.style.setProperty('--ry', '0deg')
    }

    if (cargando) {
        return (
            <div className="skeleton-card">
                <div className="sk sk-img"></div>
                <div className="sk sk-linea"></div>
                <div className="sk sk-linea corta"></div>
            </div>
        )
    }

    if (error || !data) return null

    const imagen =
        data.sprites?.other?.['official-artwork']?.front_default ||
        data.sprites?.other?.home?.front_default ||
        data.sprites?.front_default

    const colorPrincipal = colorDeTipo(data.types[0]?.type.name)

    return (
        <div className="escena">
            <div
                ref={cardRef}
                className="poke-card"
                style={{ '--c1': colorPrincipal }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => onAbrir(data)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onAbrir(data)}
            >
                <div className="fila-top">
                    <span className="poke-id">#{String(data.id).padStart(3, '0')}</span>
                    <button
                        className={`btn-fav ${esFavorito ? 'activo' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation()
                            onToggleFavorito(data.name)
                        }}
                        aria-label={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                        title="Favorito"
                    >
                        ⭐
                    </button>
                </div>

                <div className="poke-img-wrap">
                    <img className="poke-img" src={imagen} alt={data.name} loading="lazy" />
                </div>

                <h3 className="poke-nombre">{data.name.replace(/-/g, ' ')}</h3>

                <div className="poke-tipos">
                    {data.types.map((t) => (
                        <span
                            key={t.type.name}
                            className="badge-tipo"
                            style={{ '--tipo-color': colorDeTipo(t.type.name) }}
                        >
                            {nombreDeTipo(t.type.name)}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}
