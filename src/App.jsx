import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth-context'
import ProtectedRoute from './protected-route'
import DailySparkPage from './pages/daily-spark'
import HomePage from './pages/home'
import LoginPage from './pages/login'
import MoodRingPage from './pages/mood-ring'
import OnboardingPage from './pages/onboarding'
import ProfilePage from './pages/profile'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/daily-spark"
            element={
              <ProtectedRoute>
                <DailySparkPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mood-ring"
            element={
              <ProtectedRoute>
                <MoodRingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <OnboardingPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
