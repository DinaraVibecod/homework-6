import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'

type Props = {
  save: (city: string, country: string) => Promise<void>
  disabled: boolean
}

export function PlaceForm({ save, disabled }: Props) {
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!city.trim()) return setError('Введите название города')
    setError('')
    setBusy(true)
    try {
      await save(city.trim(), country.trim())
      setCity('')
      setCountry('')
    } catch {
      setError('Не удалось добавить город. Повторите попытку.')
    } finally {
      setBusy(false)
    }
  }

  return <form onSubmit={submit}>
    <h2>Новый город</h2>
    <fieldset disabled={busy || disabled}>
      <label>Город
        <input value={city} maxLength={90} placeholder="Например, Алматы"
          onChange={e => { setCity(e.target.value); setError('') }} />
      </label>
      <label>Страна <small>необязательно</small>
        <input value={country} maxLength={90} placeholder="Казахстан"
          onChange={e => setCountry(e.target.value)} />
      </label>
      <button><Plus size={19} />{busy ? 'Сохраняем…' : 'Добавить'}</button>
    </fieldset>
    {error && <p role="alert">{error}</p>}
  </form>
}
