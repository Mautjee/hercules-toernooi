import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { getDemoTeams } from '../tournament.functions'

type View = 'balie' | 'teams'

export const Route = createFileRoute('/organisator')({
  ssr: true,
  validateSearch: (search: Record<string, unknown>): { view: View } => ({
    view: search.view === 'teams' ? 'teams' : 'balie',
  }),
  loader: () => getDemoTeams(),
  component: Organiser,
})

function Organiser() {
  const teams = Route.useLoaderData()
  const { view } = Route.useSearch()
  const [arrivals, setArrivals] = useState<ReadonlySet<string>>(
    () => new Set(teams.filter((team) => team.arrived).map((team) => team.id)),
  )
  const active = teams.filter((team) => team.status === 'confirmed')
  const visible = view === 'teams' ? teams : active
  const attended = active.filter((team) => arrivals.has(team.id)).length

  function changeArrival(id: string) {
    setArrivals((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <main className="wrap organiser">
      <header>
        <h1>Organisator</h1>
        <p>Hercules 2027 · Acties worden niet opgeslagen.</p>
      </header>
      <nav className="views" aria-label="Organisatoroverzichten">
        <Link to="/organisator" search={{ view: 'balie' }} aria-current={view === 'balie' ? 'page' : undefined}>Aanmeldbalie</Link>
        <Link to="/organisator" search={{ view: 'teams' }} aria-current={view === 'teams' ? 'page' : undefined}>Alle inschrijvingen</Link>
      </nav>
      <h2>{view === 'balie' ? 'Aanmeldbalie' : 'Alle inschrijvingen'}</h2>
      <p role="status">{attended} van {active.length} bevestigde teams aangemeld</p>
      <ul className="teams">
        {visible.map((team) => {
          const arrived = arrivals.has(team.id)
          const status = team.status === 'pending' ? 'Betaling in afwachting'
            : team.status === 'cancelled' ? 'Geannuleerd'
            : arrived ? 'Aangemeld' : 'Nog niet aangemeld'
          return (
            <li key={team.id}>
              <div className="team">
                <div>
                  <h3>{team.name}</h3>
                  <p>{team.captain} · {team.headcount} deelnemers</p>
                </div>
                <div>
                  <strong>{status}</strong>
                  {team.followUp && <p className="flag">{team.followUp}</p>}
                </div>
                {team.status === 'confirmed' && view === 'balie' && (
                  <Button className="h-11 rounded-none px-4 font-bold motion-reduce:transition-none" variant={arrived ? 'outline' : 'default'} onClick={() => changeArrival(team.id)}>
                    {arrived ? 'Ongedaan maken' : 'Meld team aan'}
                  </Button>
                )}
              </div>
              <details>
                <summary>Teamdetails</summary>
                <p>Oorspronkelijk betaald: {team.paidHeadcount === null ? 'nog niet betaald' : `${team.paidHeadcount} deelnemers`}</p>
              </details>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
