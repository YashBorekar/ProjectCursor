import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import SessionsSpeakers from './components/SessionsSpeakers'
import Registration from './components/Registration'
import Location from './components/Location'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <SessionsSpeakers />
              <Registration />
              <Location />
              <Footer />
            </motion.div>
          } />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

