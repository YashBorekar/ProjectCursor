import client from './client'
import { Session } from '../types'

export const getSessions = async (): Promise<Session[]> => {
  const response = await client.get<Session[]>('/sessions')
  return response.data
}

export const createSession = async (session: Omit<Session, 'id'>): Promise<Session> => {
  const response = await client.post<Session>('/admin/sessions', session)
  return response.data
}

export const updateSession = async (id: string, session: Partial<Session>): Promise<Session> => {
  const response = await client.put<Session>(`/admin/sessions/${id}`, session)
  return response.data
}

export const deleteSession = async (id: string): Promise<void> => {
  await client.delete(`/admin/sessions/${id}`)
}

