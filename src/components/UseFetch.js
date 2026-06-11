import { useEffect, useState } from 'react'

// Caché en memoria: cada url de la PokeAPI se pide una sola vez por sesión
const cache = new Map()

export const useFetch = (url) => {
    const [result, setResult] = useState(() =>
        cache.has(url)
            ? { cargando: false, data: cache.get(url), error: null }
            : { cargando: true, data: null, error: null }
    )

    useEffect(() => {
        if (!url) {
            setResult({ cargando: false, data: null, error: null })
            return
        }

        if (cache.has(url)) {
            setResult({ cargando: false, data: cache.get(url), error: null })
            return
        }

        const controller = new AbortController()

        async function getDatos() {
            try {
                setResult({ cargando: true, data: null, error: null })
                const resp = await fetch(url, { signal: controller.signal })
                if (!resp.ok) {
                    throw new Error(`HTTP ${resp.status}`)
                }
                const data = await resp.json()
                cache.set(url, data)
                setResult({ cargando: false, data, error: null })
            } catch (e) {
                // Ignora el abort cuando la url cambia antes de terminar
                if (e.name === 'AbortError') return
                console.error(e)
                setResult({ cargando: false, data: null, error: e.message })
            }
        }

        getDatos()

        return () => controller.abort()
    }, [url])

    return result
}

// Alias para compatibilidad con imports antiguos
export const UseFetch = useFetch
