import { createServerFn } from '@tanstack/react-start'
import { readDemoTeams, readEvent, readPracticalInfo } from './tournament.server'

export const getEvent = createServerFn({ method: 'GET' }).handler(() => readEvent())
export const getPracticalInfo = createServerFn({ method: 'GET' }).handler(() => readPracticalInfo())
export const getDemoTeams = createServerFn({ method: 'GET' }).handler(() => readDemoTeams())

export const getDemoQuote = createServerFn({ method: 'POST' })
  .validator((headcount: number) => {
    if (!Number.isSafeInteger(headcount * 25) || !Number.isInteger(headcount) || headcount < 7) {
      throw new Error('Vul een heel aantal in: minimaal 7 deelnemers.')
    }
    return headcount
  })
  .handler(({ data }) => ({ total: data * readEvent().price }))
