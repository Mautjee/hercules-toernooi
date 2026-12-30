import { createServerFn } from '@tanstack/react-start'
import { readDemoTeams, readEvent, readPracticalInfo } from './tournament.server'

export const getEvent = createServerFn({ method: 'GET' }).handler(() => readEvent())
export const getPracticalInfo = createServerFn({ method: 'GET' }).handler(() => readPracticalInfo())
export const getDemoTeams = createServerFn({ method: 'GET' }).handler(() => readDemoTeams())
