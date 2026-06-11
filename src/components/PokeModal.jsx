import React, { useEffect, useState } from 'react'
import { useFetch } from './UseFetch'
import { colorDeTipo, nombreDeTipo, STATS_ES } from './tipos'

export const PokeModal = ({ pokemon, onCerrar }) => {
    const [shiny, setShiny] = useState(false)
    const especie = useFetch(pokemon?.species?.url)

    // Cerrar con Escape y bloquear el scroll del fondo
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onCerrar()
        window.addEventListener('keydown', onKey)
        document.body.style.overflow = 'hidden'
        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = ''
        }
    }, [onCerrar])

    if (!pokemon) return null

    const arte = pokemon.sprites?.other?.['official-artwork']
    const imagen = shiny
        ? arte?.front_shiny || pokemon.sprites?.front_shiny
        : arte?.front_default || pokemon.sprites?.front_default

    const colorPrincipal = colorDeTipo(pokemon.types[0]?.type.name)
    const colorSecundario = colorDeTipo(pokemon.types[1]?.type.name ?? pokemon.types[0]?.type.name)

    // Descripción de la especie en español
    const descripcion = especie.data?.flavor_text_entries
        ?.find((f) => f.language.name === 'es')
        ?.flavor_text.replace(/[\n\f]/g, ' ')

    const reproducirGrito = () => {
        const url = pokemon.cries?.latest || pokemon.cries?.legacy
        if (!url) return
        const audio = new Audio(url)
        audio.volume = 0.4
        audio.play().catch(() => {})
    }

    return (
        <div className="modal-overlay" onClick={onCerrar}>
            <div
                className="modal-panel"
                style={{ '--c1': colorPrincipal, '--c2': colorSecundario }}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="modal-cerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>

                <div className="modal-cabecera">
                    <span className="poke-id">#{String(pokemon.id).padStart(3, '0')}</span>
                    <img className="modal-img" src={imagen} alt={pokemon.name} />
                    <h2 className="modal-nombre">{pokemon.name.replace(/-/g, ' ')}</h2>

                    <div className="poke-tipos">
                        {pokemon.types.map((t) => (
                            <span
                                key={t.type.name}
                                className="badge-tipo"
                                style={{ '--tipo-color': colorDeTipo(t.type.name) }}
                            >
                                {nombreDeTipo(t.type.name)}
                            </span>
                        ))}
                    </div>

                    <div className="modal-acciones">
                        <button className={`btn mini ${shiny ? 'activo' : ''}`} onClick={() => setShiny(!shiny)}>
                            ✨ {shiny ? 'Normal' : 'Shiny'}
                        </button>
                        {(pokemon.cries?.latest || pokemon.cries?.legacy) && (
                            <button className="btn mini" onClick={reproducirGrito}>
                                🔊 Escuchar
                            </button>
                        )}
                    </div>
                </div>

                {descripcion && <p className="modal-desc">{descripcion}</p>}

                <div className="modal-medidas">
                    <div className="medida">
                        <strong>{(pokemon.height / 10).toFixed(1)} m</strong>
                        <span>Altura</span>
                    </div>
                    <div className="medida">
                        <strong>{(pokemon.weight / 10).toFixed(1)} kg</strong>
                        <span>Peso</span>
                    </div>
                    {pokemon.base_experience != null && (
                        <div className="medida">
                            <strong>{pokemon.base_experience}</strong>
                            <span>Exp. base</span>
                        </div>
                    )}
                </div>

                <h3 className="seccion-titulo">Estadísticas</h3>
                <div className="stats">
                    {pokemon.stats.map((s) => (
                        <div className="stat-fila" key={s.stat.name}>
                            <span className="etiqueta">{STATS_ES[s.stat.name] ?? s.stat.name}</span>
                            <div className="stat-barra">
                                <div style={{ '--valor': `${Math.min((s.base_stat / 200) * 100, 100)}%` }}></div>
                            </div>
                            <strong>{s.base_stat}</strong>
                        </div>
                    ))}
                </div>

                <h3 className="seccion-titulo">Habilidades</h3>
                <div className="habilidades">
                    {pokemon.abilities.map((a) => (
                        <span className="habilidad" key={a.ability.name}>
                            {a.ability.name.replace(/-/g, ' ')}
                            {a.is_hidden && ' (oculta)'}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}
