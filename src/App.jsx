import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import AllJobs from './components/AllJobs'
import AboutJobItem from './components/AboutJobItem'
import NotFound from './components/NotFound'
import RegistrationForm from './components/RegistrationForm'

const App = () => {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegistrationForm/>}/>

      {/* Protected routes */}
      <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>} />
      <Route path="/jobs" element={<ProtectedRoute><AllJobs/></ProtectedRoute>} />
      <Route path="/jobs/:id" element={<ProtectedRoute><AboutJobItem/></ProtectedRoute>} />

      {/* Not found should be public */}
      <Route path="/not-found" element={<NotFound />} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Routes>
  )
}

export default App
