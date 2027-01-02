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
  const minimumTotal = event.minimum * event.price
  const payer = 'De captain betaalt in één keer voor het hele team.'

  return (
    <main className="tournament">
      <header>
        <div className="frame">
          <div>
            <h1>Blauwe Ballen<br /> Toernooi</h1>
            <p className="invite">Trommel je vrienden op. Gooi een balletje, eet samen en blijf lekker hangen voor het feest. Kun je niet handballen? Mooi, dat hoeft ook niet.</p>
            <p><time dateTime="2027-06-19">{event.date}</time>{event.location}</p>
            <p className="age"><strong>18+</strong> Ook voor de captain</p>
          </div>
          <aside aria-label="Teaminschrijving">
            <p><strong className="price">€{event.price}</strong> per persoon</p>
            <p className="minimum">Minimaal {event.minimum} deelnemers<br />Vanaf €{minimumTotal} per team</p>
            <p>{payer}</p>
            {closed ? <strong>Inschrijving gesloten</strong> :
              <a href="/inschrijven">Schrijf je team in!</a>}
            <small>Prototype · fictieve gegevens</small>
          </aside>
        </div>
      </header>
      <div className="stripe" aria-hidden="true" />
      <section className="programme" aria-label="Voorlopig programma">
        <div className="frame">
          <div><h2>Overdag</h2><p>Handbal voor de lol met vrienden, volwassen familieleden, collega’s of teamgenoten. Bedenk een originele teamnaam en kies als je wilt een thema.</p></div>
          <div><h2>Inbegrepen</h2><p>Handbal, avondeten, twee drankjes en toegang tot het avondfeest. Het programma is voorlopig.</p></div>
          <div>
            <h2>Bij de balie</h2>
            <Await promise={practicalInfo} fallback={<p>Praktische informatie laden…</p>}>
              {(info) => <p>{info}</p>}
            </Await>
          </div>
        </div>
      </section>
      <section className="frame faq" aria-labelledby="questions">
        <h2 id="questions">Veelgestelde vragen</h2>
        <div>
          <details><summary>Wie kan meedoen?</summary><p>Iedereen vanaf 18 jaar, ook de captain. Je hebt geen handbalervaring nodig.</p></details>
          <details><summary>Hoe groot is een team?</summary><p>Minimaal {event.minimum} deelnemers.</p></details>
          <details><summary>Wat kost het en wat krijg je?</summary><p>€{event.price} per persoon, dus vanaf €{minimumTotal} per team. {payer} Inclusief handbal, avondeten, twee drankjes en feest.</p></details>
          <details><summary>Waar meld je je?</summary><p>De captain meldt zich bij de balie van {event.location}.</p></details>
          <details><summary>Plannen gewijzigd?</summary><p>De regels voor wijzigen, annuleren en terugbetaling zijn nog niet bekend.</p></details>
        </div>
      </section>
    </main>
  )
}
