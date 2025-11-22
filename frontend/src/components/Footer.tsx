import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const [password, setPassword] = useState('')
  const [showPasswordInput, setShowPasswordInput] = useState(false)
  const navigate = useNavigate()

  const handleAdminLogin = () => {
    if (password.trim()) {
      localStorage.setItem('adminPassword', password)
      navigate('/admin')
    }
  }

  return (
    <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AppDirect India</h3>
            <p className="text-slate-400">
              Leading the future of AI innovation and technology
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#sessions" className="hover:text-white transition-colors">
                  Sessions
                </a>
              </li>
              <li>
                <a href="#registration" className="hover:text-white transition-colors">
                  Registration
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  Location
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Admin Access</h3>
            {!showPasswordInput ? (
              <button
                onClick={() => setShowPasswordInput(true)}
                className="btn-secondary bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
              >
                Admin Login
              </button>
            ) : (
              <div className="space-y-3">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAdminLogin}
                    className="btn-primary flex-1 text-sm py-2"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordInput(false)
                      setPassword('')
                    }}
                    className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2024 AppDirect India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

