import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { preview, teamTotal } from '../registration'
import { getEvent } from '../tournament.functions'

export const Route = createFileRoute('/inschrijven')({
  validateSearch: preview,
  loader: () => getEvent(),
  head: () => ({ meta: [{ title: 'Team inschrijven · Hercules · Demo' }] }),
  component: Registration,
})

function Registration() {
  const { closed } = Route.useSearch()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [closed])

  return (
    <main className="festival signup">
      <div className="wrap">
        <h1 tabIndex={-1} ref={heading}>{closed ? 'Inschrijving gesloten' : 'Team inschrijven'}</h1>
        {!closed && <TeamForm />}
        <a href={closed ? '/?closed=true' : '/'}>Terug naar het toernooi</a>
      </div>
    </main>
  )
}

const fields = [
  { id: 'team', label: 'Teamnaam', error: 'Vul een teamnaam in.' },
  { id: 'captain', label: 'Naam captain', error: 'Vul de naam van de captain in.' },
  { id: 'email', label: 'E-mailadres captain', error: 'Vul een geldig e-mailadres in.' },
]

function TeamForm() {
  const event = Route.useLoaderData()
  const [count, setCount] = useState(String(event.minimum))
  const total = teamTotal(count, event)
  const [attempted, setAttempted] = useState(false)
  const [review, setReview] = useState('')
  const summary = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (review) summary.current?.focus()
  }, [review])

  function check(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setAttempted(true)
    const invalid = e.currentTarget.querySelector<HTMLInputElement>('input:invalid, [aria-invalid=true]')
    if (invalid) invalid.focus()
    else {
      const inputs = e.currentTarget.elements
      setReview(fields.map(({ id }) => (inputs.namedItem(id) as HTMLInputElement).value.trim()).join(' · '))
    }
  }

  return (
    <>
      <p><strong>Demo: gebruik alleen verzonnen gegevens.</strong> Er wordt niets opgeslagen, verstuurd of betaald.</p>
      <form noValidate autoComplete="off" onSubmit={check} onChange={() => setReview('')}
        className={attempted ? 'attempted' : ''}>
        <div>
          {fields.map(({ id, label, error }) => (
            <div key={id}>
              <label htmlFor={id}>{label}</label>
              <input id={id} type={id === 'email' ? 'email' : 'text'} required
                pattern={id === 'email' ? undefined : '.*\\S.*'} aria-describedby={`${id}-error`} />
              <p className="error" id={`${id}-error`}>{error}</p>
            </div>
          ))}
          <label htmlFor="headcount">Aantal deelnemers</label>
          <input id="headcount" required inputMode="numeric" value={count} aria-invalid={total === null}
            aria-describedby="total" onChange={e => setCount(e.target.value)} />
        </div>
        <div>
          <p role="status" id="total">{total === null
            ? `Vul een heel aantal van minimaal ${event.minimum} deelnemers in.`
            : `Teamtotaal: ${Number(count)} × €${event.price} = €${total}`}</p>
          <p>De captain betaalt in één keer voor het hele team.</p>
          <label className="declaration">
            <input id="age" type="checkbox" required aria-describedby="age-error" />
            Op 19 juni 2027 is iedereen in mijn team, inclusief ikzelf, 18 jaar of ouder.
          </label>
          <p className="error" id="age-error">Bevestig dat iedereen 18 jaar of ouder is.</p>
          <button type="submit" className="primary">Controleer team (demo)</button>
          {review && <p ref={summary} tabIndex={-1}>
            <strong>Teamoverzicht</strong><br />{review}<br />
            {Number(count)} deelnemers · €{total}<br />
            Dit is een demo. Je team is niet ingeschreven.
          </p>}
        </div>
      </form>
    </>
  )
}
