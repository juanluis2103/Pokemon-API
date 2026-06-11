import React, { useEffect, useMemo, useState } from 'react'
import { ContenedorCards } from './ContenedorCards'
import { PokeModal } from './PokeModal'
import { useFetch } from './UseFetch'
import { useFavoritos } from './useFavoritos'
import { TIPOS, nombreDeTipo, colorDeTipo } from './tipos'

const POR_PAGINA = 24
const MAX_ID_POKEMON = 1025

// Pequeño debounce para no filtrar (y disparar fetches de cards) en cada tecla
const useDebounce = (valor, ms = 300) => {
    const [debounced, setDebounced] = useState(valor)
    useEffect(() => {
        const t = setTimeout(() => setDebounced(valor), ms)
        return () => clearTimeout(t)
    }, [valor, ms])
    return debounced
}

export const Main = () => {
    // Índice completo de pokémon (solo nombres y urls): permite búsqueda global
    const indice = useFetch('https://pokeapi.co/api/v2/pokemon?limit=20000&offset=0')

    const [busqueda, setBusqueda] = useState('')
    const busquedaDebounced = useDebounce(busqueda)
    const [tipo, setTipo] = useState('')
    const tipoData = useFetch(tipo ? `https://pokeapi.co/api/v2/type/${tipo}` : null)

    const [soloFavoritos, setSoloFavoritos] = useState(false)
    const { favoritos, toggleFavorito } = useFavoritos()

    const [pagina, setPagina] = useState(0)
    const [seleccionado, setSeleccionado] = useState(null)

    // Lista filtrada: tipo -> favoritos -> texto
    const lista = useMemo(() => {
        let base = indice.data?.results ?? []

        if (tipo && tipoData.data) {
            base = tipoData.data.pokemon.map((p) => p.pokemon)
        }

        if (soloFavoritos) {
            base = base.filter((p) => favoritos.includes(p.name))
        }

        const texto = busquedaDebounced.trim().toLowerCase()
        if (texto) {
            base = base.filter((p) => p.name.includes(texto))
        }

        return base
    }, [indice.data, tipo, tipoData.data, soloFavoritos, favoritos, busquedaDebounced])

    const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA))
    const visibles = lista.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA)

    // Vuelve a la página 1 cuando cambia cualquier filtro
    useEffect(() => {
        setPagina(0)
    }, [busquedaDebounced, tipo, soloFavoritos])

    const cambiarPagina = (nueva) => {
        setPagina(nueva)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const sorprendeme = async () => {
        const id = Math.floor(Math.random() * MAX_ID_POKEMON) + 1
        try {
            const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
            setSeleccionado(await resp.json())
        } catch (e) {
            console.error(e)
        }
    }

    const cargandoLista = indice.cargando || (tipo && tipoData.cargando)

    return (
        <main>
            <header className="hero">
                <h1>PokéDex</h1>
                <p>¡Atrápalos todos! · {indice.data ? `${indice.data.count} pokémon` : 'cargando...'}</p>
            </header>

            <section className="controles">
                <div className="fila-busqueda">
                    <div className="buscador">
                        <svg className="lupa" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="search"
                            placeholder="Busca cualquier pokémon..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            aria-label="Buscar pokémon"
                        />
                    </div>

                    <button
                        className={`btn ${soloFavoritos ? 'activo' : ''}`}
                        onClick={() => setSoloFavoritos(!soloFavoritos)}
                    >
                        ⭐ Favoritos {favoritos.length > 0 && `(${favoritos.length})`}
                    </button>

                    <button className="btn sorpresa" onClick={sorprendeme}>
                        🎲 Sorpréndeme
                    </button>
                </div>

                <div className="tipos-chips">
                    {Object.keys(TIPOS).map((t) => (
                        <button
                            key={t}
                            className={`chip ${tipo === t ? 'activo' : ''}`}
                            style={{ '--chip-color': colorDeTipo(t) }}
                            onClick={() => setTipo(tipo === t ? '' : t)}
                        >
                            {nombreDeTipo(t)}
                        </button>
                    ))}
                </div>
            </section>

            {cargandoLista ? (
                <div className="loader">
                    <div className="pokeball grande" aria-hidden="true"></div>
                    <p>Cargando pokédex...</p>
                </div>
            ) : (
                <>
                    <ContenedorCards
                        results={visibles}
                        favoritos={favoritos}
                        onToggleFavorito={toggleFavorito}
                        onAbrir={setSeleccionado}
                    />

                    {totalPaginas > 1 && (
                        <div className="paginacion">
                            <button
                                className="btn-pag"
                                disabled={pagina === 0}
                                onClick={() => cambiarPagina(pagina - 1)}
                                aria-label="Página anterior"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="15 6 9 12 15 18" />
                                </svg>
                            </button>

                            <span className="info">
                                Página {pagina + 1} de {totalPaginas}
                            </span>

                            <button
                                className="btn-pag"
                                disabled={pagina >= totalPaginas - 1}
                                onClick={() => cambiarPagina(pagina + 1)}
                                aria-label="Página siguiente"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="9 6 15 12 9 18" />
                                </svg>
                            </button>
                        </div>
                    )}
                </>
            )}

            {seleccionado && (
                <PokeModal pokemon={seleccionado} onCerrar={() => setSeleccionado(null)} />
            )}
        </main>
    )
}
