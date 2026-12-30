import { useEffect, useState } from 'react'
import { Compass } from 'lucide-react'
import { PlaceForm } from './PlaceForm'
import { PlaceList } from './PlaceList'

export type Place = { id: number; city: string; country: string }

export function App() {
  const [places, setPlaces] = useState<Place[]>([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  async function load() {
    setStatus('loading')
    try {
      const res = await fetch('/api/places')
      if (!res.ok) throw new Error('HTTP ' + res.status)
      setPlaces(await res.json())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => { void load() }, [])

  async function addPlace(city: string, country: string) {
    const res = await fetch('/api/places', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ city, country }),
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const added: Place = await res.json()
    setPlaces(current => [...current, added])
    setQuery('')
  }

  const term = query.trim().toLocaleLowerCase()
  const filteredPlaces = places.filter(p =>
    `${p.city} ${p.country}`.toLocaleLowerCase().includes(term)
  )

  return <>
    <header>
      <div><Compass size={25} />Дневник путешествий</div>
      <h1>Куда поехать?</h1>
    </header>
    <main>
      <PlaceForm save={addPlace} disabled={status !== 'ready'} />
      {status === 'loading' && <p role="status">Загружаем города…</p>}
      {status === 'error' && <section role="alert">
        <p>Не удалось загрузить города.</p>
        <button onClick={load}>Повторить загрузку</button>
      </section>}
      {status === 'ready' && <PlaceList places={filteredPlaces} total={places.length}
        query={query} onQuery={setQuery} />}
    </main>
  </>
}
