import { MapPin, Search } from 'lucide-react'
import type { Place } from './App'

type Props = {
  places: Place[]
  total: number
  query: string
  onQuery: (text: string) => void
}

export function PlaceList({ places, total, query, onQuery }: Props) {
  return <section>
    <h2>Мои города <span>{total}</span></h2>
    <div className="search">
      <Search size={19} />
      <input type="search" aria-label="Поиск" placeholder="Найти город или страну"
        value={query} onChange={e => onQuery(e.target.value)} />
    </div>
    {total === 0 && <p>Путешествий пока нет. Впишите город, в котором побывали или мечтаете побывать, и нажмите «Добавить».</p>}
    {total > 0 && !places.length && <p>Такого города в списке нет. Проверьте, нет ли опечатки, или сотрите запрос, чтобы увидеть все города.</p>}
    <ol>{places.map(place =>
      <li key={place.id}>
        <i><MapPin size={22} /></i>
        <div><strong>{place.city}</strong>{place.country || 'Страна не указана'}</div>
      </li>
    )}</ol>
  </section>
}
