export interface Attendee {
  id: string
  name: string
  email: string
  designation: string
  registeredAt: string
}

export interface Speaker {
  id: string
  name: string
  title: string
  bio: string
  imageUrl?: string
}

export interface Session {
  id: string
  title: string
  description: string
  time: string
  speakerIds: string[]
  speakers?: Speaker[]
}

export interface RegisterRequest {
  name: string
  email: string
  designation: string
}

export interface AttendeeStats {
  total: number
  byDesignation: Record<string, number>
}

