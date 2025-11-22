import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Session, Speaker } from '../types'
import { getSessions } from '../api/sessions'
import { getSpeakers } from '../api/speakers'

const SessionsSpeakers = () => {
  const [sessions, setSessions] = useState<Session[]>([])
  const [speakers, setSpeakers] = useState<Speaker[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sessionsData, speakersData] = await Promise.all([
          getSessions(),
          getSpeakers(),
        ])
        setSessions(sessionsData)
        setSpeakers(speakersData)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const getSpeakerById = (id: string) => {
    return speakers.find(s => s.id === id)
  }

  if (loading) {
    return (
      <section id="sessions" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      </section>
    )
  }

  return (
    <section id="sessions" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Sessions & Speakers
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover cutting-edge AI sessions led by industry experts
          </p>
        </motion.div>

        {sessions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">No sessions available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessions.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group hover:scale-105"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {session.time}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {session.title}
                </h3>
                
                <p className="text-slate-600 mb-6 line-clamp-3">
                  {session.description}
                </p>

                {session.speakers && session.speakers.length > 0 && (
                  <div className="border-t pt-4">
                    <p className="text-sm font-semibold text-slate-500 mb-3">Speakers:</p>
                    <div className="space-y-2">
                      {session.speakers.map((speaker) => (
                        <div key={speaker.id} className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                            {speaker.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{speaker.name}</p>
                            <p className="text-sm text-slate-500">{speaker.title}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {session.speakerIds && session.speakerIds.length > 0 && !session.speakers && (
                  <div className="border-t pt-4">
                    <p className="text-sm font-semibold text-slate-500 mb-3">Speakers:</p>
                    <div className="space-y-2">
                      {session.speakerIds.map((speakerId) => {
                        const speaker = getSpeakerById(speakerId)
                        if (!speaker) return null
                        return (
                          <div key={speakerId} className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                              {speaker.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900">{speaker.name}</p>
                              <p className="text-sm text-slate-500">{speaker.title}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default SessionsSpeakers

