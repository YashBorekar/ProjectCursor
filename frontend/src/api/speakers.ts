import client from './client'
import { Speaker } from '../types'

export const getSpeakers = async (): Promise<Speaker[]> => {
  const response = await client.get<Speaker[]>('/speakers')
  return response.data
}

export const createSpeaker = async (speaker: Omit<Speaker, 'id'>): Promise<Speaker> => {
  const response = await client.post<Speaker>('/admin/speakers', speaker)
  return response.data
}

export const updateSpeaker = async (id: string, speaker: Partial<Speaker>): Promise<Speaker> => {
  const response = await client.put<Speaker>(`/admin/speakers/${id}`, speaker)
  return response.data
}

export const deleteSpeaker = async (id: string): Promise<void> => {
  await client.delete(`/admin/speakers/${id}`)
}

