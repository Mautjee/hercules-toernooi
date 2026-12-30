import '@tanstack/react-start/server-only'

export function readEvent() {
  return { date: 'Zaterdag 19 juni 2027', location: 'Hercules Handbal, Den Haag', price: 25, minimum: 7 }
}

export async function readPracticalInfo() {
  // An artificial delay makes the streamed document observable in this prototype.
  await new Promise<void>((resolve) => setTimeout(resolve, 650))
  return 'De captain haalt bij aankomst aan de balie een envelop op met het wedstrijdschema, de consumptiemuntjes en de spelregels.'
}

export function readDemoTeams() {
  return [
    { id: 'bliksem', name: 'Blauwe Bliksem', captain: 'Sam', headcount: 9, paidHeadcount: 8, status: 'confirmed', arrived: false, followUp: '€ 25 nog te innen' },
    { id: 'zomerworp', name: 'De Zomerworp', captain: 'Robin', headcount: 7, paidHeadcount: 7, status: 'confirmed', arrived: true, followUp: null },
    { id: 'balkon', name: 'Handbal op Hakken', captain: 'Charlie', headcount: 8, paidHeadcount: null, status: 'pending', arrived: false, followUp: null },
    { id: 'hars', name: 'Zonder Hars', captain: 'Noor', headcount: 7, paidHeadcount: 7, status: 'cancelled', arrived: false, followUp: null },
  ] as const
}
