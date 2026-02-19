import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// ✅ Toast Context
import { ToastProvider } from './context/ToastContext'

// Components
import Navbar from './components/common/Navbar'
import Sidebar from './components/layout/Sidebar'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Workouts from './pages/Workouts'
import Nutrition from './pages/Nutrition'
import Progress from './pages/Progress'
import Profile from './pages/Profile'
import GoalsPage from './pages/Goals'
import NotificationsPage from './pages/NotificationsPage'

// Analytics Pages
import WorkoutAnalytics from './components/analytics/WorkoutAnalytics'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen bg-gray-100 flex">

          {user && <Sidebar />}

          <div className="flex-1 flex flex-col min-h-screen">

            {/* ✅ Navbar */}
            <Navbar />

            {/* ✅ Main */}
            <main className={`flex-1 ${user ? 'ml-0 md:ml-64' : ''} p-4 sm:p-6 bg-gray-100`}>
              <Routes>

                {/* ✅ Public (Unauth routes) */}
                <Route
                  path="/register"
                  element={!user ? <Register /> : <Navigate to="/dashboard" />}
                />

                <Route
                  path="/login"
                  element={!user ? <Login /> : <Navigate to="/dashboard" />}
                />

                {/* ✅ Protected Routes */}
                <Route
                  path="/dashboard"
                  element={user ? <Dashboard /> : <Navigate to="/login" />}
                />

                <Route
                  path="/workouts"
                  element={user ? <Workouts /> : <Navigate to="/login" />}
                />

                <Route
                  path="/nutrition"
                  element={user ? <Nutrition /> : <Navigate to="/login" />}
                />

                <Route
                  path="/progress"
                  element={user ? <Progress /> : <Navigate to="/login" />}
                />

                <Route
                  path="/profile"
                  element={user ? <Profile /> : <Navigate to="/login" />}
                />

                <Route
                  path="/goals"
                  element={user ? <GoalsPage /> : <Navigate to="/login" />}
                />

                <Route
                  path="/notifications"
                  element={user ? <NotificationsPage /> : <Navigate to="/login" />}
                />

                <Route
                  path="/analytics/workouts"
                  element={user ? <WorkoutAnalytics /> : <Navigate to="/login" />}
                />

                {/* ✅ Default Redirect */}
                <Route
                  path="/"
                  element={<Navigate to={user ? "/dashboard" : "/register"} />}
                />

              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </ToastProvider>
  )
}

export default App
