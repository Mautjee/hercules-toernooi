import { Await, createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getDemoQuote, getEvent, getPracticalInfo } from '../tournament.functions'

export const Route = createFileRoute('/')({
  ssr: true,
  loader: async () => {
    const practicalInfo = getPracticalInfo()
    return { event: await getEvent(), practicalInfo }
  },
  component: Tournament,
})

function Tournament() {
  const { event, practicalInfo } = Route.useLoaderData()

  return (
    <main>
      <header className="hero">
        <div className="wrap hero-layout">
          <div>
            <h1>Blauwe Ballen<br />Toernooi</h1>
            <p className="date">{event.date}</p>
            <p>{event.location}</p>
            <p className="intro">Trommel je vrienden op voor een dag handbal, samen eten en een avond feest. Handbalervaring is niet nodig.</p>
            <a className="button primary" href="#team">SCHRIJF JE TEAM IN!</a>
            <p className="facts"><span>18+</span> · Minimaal {event.minimum} spelers · € {event.price} per persoon</p>
          </div>
          <svg className="handball" viewBox="0 0 160 160" aria-hidden="true" fill="none">
            <circle cx="80" cy="80" r="77" fill="var(--white)" stroke="var(--ink)" strokeWidth="5" />
            <path d="M25 26c44 10 73 52 72 131M131 22C109 42 108 92 149 117M5 95c41-30 75-29 148-34M52 152c20-32 50-50 97-54" stroke="var(--ink)" strokeWidth="4" />
            <circle cx="120" cy="36" r="8" fill="var(--pink)" />
          </svg>
        </div>
      </header>
      <section className="wrap programme">
        <h2>Van eerste worp tot laatste dans</h2>
        <div>
          <p><strong>Overdag:</strong> handbal, gezelligheid en de gekste teamthema’s.</p>
          <p><strong>’s Avonds:</strong> samen eten, twee drankjes van de bar en het avondfeest.</p>
          <section aria-labelledby="arrival-title">
            <h3 id="arrival-title">Bij aankomst</h3>
            <Await promise={practicalInfo} fallback={<p>Praktische informatie laden…</p>}>
              {(info) => <p>{info}</p>}
            </Await>
          </section>
        </div>
      </section>
      <section className="quote" id="team">
        <div className="wrap">
          <h2>Bereken je teamtotaal</h2>
          <p>Dit is een demo. Je kunt nog geen team inschrijven of betalen.</p>
          <Quote minimum={event.minimum} />
        </div>
      </section>
    </main>
  )
}

const euro = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' })

function Quote({ minimum }: { minimum: number }) {
  const requestQuote = useServerFn(getDemoQuote)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const headcount = Number(new FormData(event.currentTarget).get('headcount'))
    setLoading(true)
    setMessage('')
    try {
      const { total } = await requestQuote({ data: headcount })
      setMessage(`Teamtotaal: ${euro.format(total)}`)
    } catch {
      setMessage('Het teamtotaal kon niet worden berekend. Controleer het aantal en probeer het opnieuw.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="headcount">Aantal deelnemers</label>
      <div className="quote-controls">
        <Input className="h-11 w-28 rounded-none bg-white motion-reduce:transition-none" id="headcount" name="headcount" type="number" min={minimum} step="1" defaultValue={minimum} required />
        <Button className="h-11 rounded-none px-4 font-bold motion-reduce:transition-none" disabled={loading} type="submit">{loading ? 'Even wachten…' : 'Bereken totaal'}</Button>
      </div>
      <p role="status">{message}</p>
    </form>
  )
}
