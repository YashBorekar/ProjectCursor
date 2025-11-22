import client from './client'
import { Attendee, RegisterRequest, AttendeeStats } from '../types'

export const getAttendeeCount = async (): Promise<number> => {
  const response = await client.get<{ count: number }>('/attendees/count')
  return response.data.count
}

export const registerAttendee = async (data: RegisterRequest): Promise<Attendee> => {
  const response = await client.post<Attendee>('/attendees', data)
  return response.data
}

export const getAllAttendees = async (): Promise<Attendee[]> => {
  const response = await client.get<Attendee[]>('/admin/attendees')
  return response.data
}

export const getAttendeeStats = async (): Promise<AttendeeStats> => {
  const response = await client.get<AttendeeStats>('/admin/attendees/stats')
  return response.data
}

