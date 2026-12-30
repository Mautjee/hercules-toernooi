import { Await, createFileRoute } from '@tanstack/react-router'
import { preview } from '../registration'
import { getEvent, getPracticalInfo } from '../tournament.functions'

export const Route = createFileRoute('/')({
  ssr: true,
  validateSearch: preview,
  loader: async () => {
    const practicalInfo = getPracticalInfo()
    return { event: await getEvent(), practicalInfo }
  },
  component: Tournament,
})

function Tournament() {
  const { event, practicalInfo } = Route.useLoaderData()
  const { closed } = Route.useSearch()
  const price = <>€{event.price} per persoon, dus vanaf €{event.minimum * event.price} per team.</>
  const payer = 'De captain betaalt in één keer voor het hele team.'
  const included = 'Inclusief handbal, avondeten, twee drankjes en feest.'

  return (
    <main className="festival">
      <header className="hero">
        <div className="wrap hero-layout">
          <div>
            <h1><span>Hercules</span> Blauwe Ballen<br />Toernooi</h1>
            <p className="date">{event.date}</p>
            <p>{event.location}</p>
            <p className="intro">Trommel je vrienden op voor handbal en feest. Geen ervaring nodig.</p>
            <p className="facts"><span>18+</span> voor iedereen, ook de captain</p>
            <div className="ticket">
              <p>Minimaal {event.minimum} deelnemers.<br /><strong>{price}</strong><br />{payer}</p>
              {closed ? <strong>Inschrijving gesloten</strong> :
                <a className="primary" href="/inschrijven">Schrijf je team in!</a>}
            </div>
            <p>{included}</p>
            <p>Prototype · alleen fictieve gegevens</p>
          </div>
          <svg className="handball" viewBox="0 0 160 160" aria-hidden="true" fill="none">
            <circle cx="80" cy="80" r="77" fill="var(--white)" stroke="var(--ink)" strokeWidth="5" />
            <path d="M25 26c44 10 73 52 72 131M131 22C109 42 108 92 149 117M5 95c41-30 75-29 148-34M52 152c20-32 50-50 97-54" stroke="var(--ink)" strokeWidth="4" />
            <circle cx="120" cy="36" r="8" fill="var(--pink)" />
          </svg>
        </div>
      </header>
      <section className="wrap" aria-labelledby="programme">
        <h2 id="programme">Voorlopig programma</h2>
        <ol>
          <li><strong>Aankomst</strong> Meld je bij de balie.</li>
          <li><strong>Overdag</strong> Handbal voor de lol met vrienden, volwassen familieleden, collega’s of teamgenoten. Bedenk een originele teamnaam en kies als je wilt een leuk thema.</li>
          <li><strong>Avond</strong> Samen eten, twee drankjes en feest.</li>
        </ol>
      </section>
      <section className="wrap" aria-labelledby="practical">
        <h2 id="practical">Praktisch</h2>
        <strong>{event.location}</strong>
        <Await promise={practicalInfo} fallback={<p>Praktische informatie laden…</p>}>
          {(info) => <p>{info}</p>}
        </Await>
      </section>
      <section className="wrap" aria-labelledby="faq">
        <h2 id="faq">Veelgestelde vragen</h2>
        <details><summary>Wie kan meedoen?</summary>Iedereen vanaf 18 jaar, ook de captain. Je hebt geen handbalervaring nodig.</details>
        <details><summary>Hoe groot is een team?</summary>Minimaal {event.minimum} deelnemers.</details>
        <details><summary>Wat kost het en wat krijg je?</summary>{price} {payer} {included}</details>
        <details><summary>Waar meld je je?</summary>De captain meldt zich bij de balie van {event.location}.</details>
        <details><summary>Plannen gewijzigd?</summary>De regels voor wijzigen, annuleren en terugbetaling zijn nog niet bekend.</details>
      </section>
    </main>
  )
}
