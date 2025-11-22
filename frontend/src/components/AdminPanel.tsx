import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Attendee, Speaker, Session, AttendeeStats } from '../types'
import { getAllAttendees, getAttendeeStats } from '../api/attendees'
import { getSpeakers, createSpeaker, updateSpeaker, deleteSpeaker } from '../api/speakers'
import { getSessions, createSession, updateSession, deleteSession } from '../api/sessions'

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#6366f1', '#14b8a6', '#f97316']

const AdminPanel = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'attendees' | 'speakers' | 'sessions' | 'stats'>('attendees')
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [speakers, setSpeakers] = useState<Speaker[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [stats, setStats] = useState<AttendeeStats>({ total: 0, byDesignation: {} })
  const [loading, setLoading] = useState(true)

  // Speaker form
  const [showSpeakerForm, setShowSpeakerForm] = useState(false)
  const [editingSpeaker, setEditingSpeaker] = useState<Speaker | null>(null)
  const [speakerForm, setSpeakerForm] = useState<Omit<Speaker, 'id'>>({
    name: '',
    title: '',
    bio: '',
    imageUrl: '',
  })

  // Session form
  const [showSessionForm, setShowSessionForm] = useState(false)
  const [editingSession, setEditingSession] = useState<Session | null>(null)
  const [sessionForm, setSessionForm] = useState<Omit<Session, 'id'>>({
    title: '',
    description: '',
    time: '',
    speakerIds: [],
  })

  useEffect(() => {
    const adminPassword = localStorage.getItem('adminPassword')
    if (!adminPassword) {
      navigate('/')
      return
    }
    fetchData()
  }, [navigate])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [attendeesData, speakersData, sessionsData, statsData] = await Promise.all([
        getAllAttendees(),
        getSpeakers(),
        getSessions(),
        getAttendeeStats(),
      ])
      setAttendees(attendeesData)
      setSpeakers(speakersData)
      setSessions(sessionsData)
      setStats(statsData)
    } catch (error: any) {
      if (error.response?.status === 401) {
        localStorage.removeItem('adminPassword')
        navigate('/')
      }
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminPassword')
    navigate('/')
  }

  // Speaker handlers
  const handleCreateSpeaker = async () => {
    try {
      if (editingSpeaker) {
        await updateSpeaker(editingSpeaker.id, speakerForm)
      } else {
        await createSpeaker(speakerForm)
      }
      await fetchData()
      setShowSpeakerForm(false)
      setEditingSpeaker(null)
      setSpeakerForm({ name: '', title: '', bio: '', imageUrl: '' })
    } catch (error) {
      console.error('Error saving speaker:', error)
      alert('Failed to save speaker. Please try again.')
    }
  }

  const handleEditSpeaker = (speaker: Speaker) => {
    setEditingSpeaker(speaker)
    setSpeakerForm({
      name: speaker.name,
      title: speaker.title,
      bio: speaker.bio,
      imageUrl: speaker.imageUrl || '',
    })
    setShowSpeakerForm(true)
  }

  const handleDeleteSpeaker = async (id: string) => {
    if (!confirm('Are you sure you want to delete this speaker?')) return
    try {
      await deleteSpeaker(id)
      await fetchData()
    } catch (error) {
      console.error('Error deleting speaker:', error)
      alert('Failed to delete speaker. Please try again.')
    }
  }

  // Session handlers
  const handleCreateSession = async () => {
    try {
      if (editingSession) {
        await updateSession(editingSession.id, sessionForm)
      } else {
        await createSession(sessionForm)
      }
      await fetchData()
      setShowSessionForm(false)
      setEditingSession(null)
      setSessionForm({ title: '', description: '', time: '', speakerIds: [] })
    } catch (error) {
      console.error('Error saving session:', error)
      alert('Failed to save session. Please try again.')
    }
  }

  const handleEditSession = (session: Session) => {
    setEditingSession(session)
    setSessionForm({
      title: session.title,
      description: session.description,
      time: session.time,
      speakerIds: session.speakerIds || [],
    })
    setShowSessionForm(true)
  }

  const handleDeleteSession = async (id: string) => {
    if (!confirm('Are you sure you want to delete this session?')) return
    try {
      await deleteSession(id)
      await fetchData()
    } catch (error) {
      console.error('Error deleting session:', error)
      alert('Failed to delete session. Please try again.')
    }
  }

  const toggleSpeakerInSession = (speakerId: string) => {
    setSessionForm({
      ...sessionForm,
      speakerIds: sessionForm.speakerIds.includes(speakerId)
        ? sessionForm.speakerIds.filter(id => id !== speakerId)
        : [...sessionForm.speakerIds, speakerId],
    })
  }

  const chartData = Object.entries(stats.byDesignation).map(([name, value]) => ({
    name,
    value,
  }))

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b">
          {(['attendees', 'speakers', 'sessions', 'stats'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Attendees Tab */}
        {activeTab === 'attendees' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Attendees ({attendees.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Designation</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Registered At</th>
                  </tr>
                </thead>
                <tbody>
                  {attendees.map((attendee) => (
                    <tr key={attendee.id} className="border-b hover:bg-slate-50">
                      <td className="py-3 px-4">{attendee.name}</td>
                      <td className="py-3 px-4">{attendee.email}</td>
                      <td className="py-3 px-4">{attendee.designation}</td>
                      <td className="py-3 px-4">
                        {new Date(attendee.registeredAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Speakers Tab */}
        {activeTab === 'speakers' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Speakers</h2>
              <button
                onClick={() => {
                  setEditingSpeaker(null)
                  setSpeakerForm({ name: '', title: '', bio: '', imageUrl: '' })
                  setShowSpeakerForm(true)
                }}
                className="btn-primary"
              >
                Add Speaker
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {speakers.map((speaker) => (
                <div key={speaker.id} className="card">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{speaker.name}</h3>
                      <p className="text-slate-600">{speaker.title}</p>
                    </div>
                  </div>
                  <p className="text-slate-700 mb-4 line-clamp-3">{speaker.bio}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditSpeaker(speaker)}
                      className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors flex-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteSpeaker(speaker.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex-1"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Speaker Form Modal */}
            {showSpeakerForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                >
                  <h3 className="text-2xl font-bold mb-6">
                    {editingSpeaker ? 'Edit Speaker' : 'Add Speaker'}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Name *</label>
                      <input
                        type="text"
                        value={speakerForm.name}
                        onChange={(e) => setSpeakerForm({ ...speakerForm, name: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Title *</label>
                      <input
                        type="text"
                        value={speakerForm.title}
                        onChange={(e) => setSpeakerForm({ ...speakerForm, title: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Bio *</label>
                      <textarea
                        value={speakerForm.bio}
                        onChange={(e) => setSpeakerForm({ ...speakerForm, bio: e.target.value })}
                        className="input-field"
                        rows={4}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Image URL</label>
                      <input
                        type="url"
                        value={speakerForm.imageUrl}
                        onChange={(e) => setSpeakerForm({ ...speakerForm, imageUrl: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <button onClick={handleCreateSpeaker} className="btn-primary flex-1">
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setShowSpeakerForm(false)
                        setEditingSpeaker(null)
                      }}
                      className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}

        {/* Sessions Tab */}
        {activeTab === 'sessions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Sessions</h2>
              <button
                onClick={() => {
                  setEditingSession(null)
                  setSessionForm({ title: '', description: '', time: '', speakerIds: [] })
                  setShowSessionForm(true)
                }}
                className="btn-primary"
              >
                Add Session
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {sessions.map((session) => (
                <div key={session.id} className="card">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                      {session.time}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{session.title}</h3>
                  <p className="text-slate-600 mb-4 line-clamp-2">{session.description}</p>
                  {session.speakers && session.speakers.length > 0 && (
                    <p className="text-sm text-slate-500 mb-4">
                      Speakers: {session.speakers.map(s => s.name).join(', ')}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditSession(session)}
                      className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors flex-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteSession(session.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex-1"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Session Form Modal */}
            {showSessionForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                >
                  <h3 className="text-2xl font-bold mb-6">
                    {editingSession ? 'Edit Session' : 'Add Session'}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Title *</label>
                      <input
                        type="text"
                        value={sessionForm.title}
                        onChange={(e) => setSessionForm({ ...sessionForm, title: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Time *</label>
                      <input
                        type="text"
                        value={sessionForm.time}
                        onChange={(e) => setSessionForm({ ...sessionForm, time: e.target.value })}
                        className="input-field"
                        placeholder="e.g., 10:00 AM - 11:00 AM"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Description *</label>
                      <textarea
                        value={sessionForm.description}
                        onChange={(e) => setSessionForm({ ...sessionForm, description: e.target.value })}
                        className="input-field"
                        rows={4}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Speakers</label>
                      <div className="space-y-2 max-h-48 overflow-y-auto border rounded-lg p-4">
                        {speakers.map((speaker) => (
                          <label key={speaker.id} className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={sessionForm.speakerIds.includes(speaker.id)}
                              onChange={() => toggleSpeakerInSession(speaker.id)}
                              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            />
                            <span>{speaker.name} - {speaker.title}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <button onClick={handleCreateSession} className="btn-primary flex-1">
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setShowSessionForm(false)
                        setEditingSession(null)
                      }}
                      className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Attendee Statistics
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="mb-4">
                  <p className="text-3xl font-bold text-primary-600 mb-2">{stats.total}</p>
                  <p className="text-slate-600">Total Attendees</p>
                </div>
                <div className="space-y-2">
                  {Object.entries(stats.byDesignation).map(([designation, count]) => (
                    <div key={designation} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="font-medium text-slate-700">{designation}</span>
                      <span className="font-bold text-primary-600">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Breakdown by Designation</h3>
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {chartData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-slate-500 text-center py-12">No data available</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel

