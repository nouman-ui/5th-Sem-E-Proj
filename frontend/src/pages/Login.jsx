import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogIn } from 'lucide-react'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!formData.email || !formData.password) {
      setError("⚠ Please enter email & password")
      return
    }

    setLoading(true)

    const result = await login(formData.email, formData.password)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.message || "Login failed")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

      {/* LEFT SIDE */}
      <div className="hidden md:flex md:w-1/2 items-center justify-center text-white p-12">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Welcome Back to <span className="text-yellow-300">FitTrack</span> 💪
          </h1>
          <p className="text-lg opacity-90">
            Track your fitness journey, stay motivated, and reach your goals.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 space-y-8 border border-white/30">

          <div className="text-center">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-purple-100 rounded-full">
                <LogIn className="w-6 h-6 text-purple-700" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Sign in to your account</h2>
            <p className="text-sm text-gray-600 mt-1">
              Continue your fitness journey
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-2 rounded-md text-sm text-center">
                {error}
              </div>
            )}

            <div className="space-y-4">

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full px-4 py-2 
                             border border-gray-300 rounded-lg shadow-sm 
                             focus:ring-2 focus:ring-purple-500 
                             focus:border-purple-500 outline-none"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full px-4 py-2 
                             border border-gray-300 rounded-lg shadow-sm 
                             focus:ring-2 focus:ring-purple-500 
                             focus:border-purple-500 outline-none"
                  placeholder="Enter your password"
                />
              </div>

            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 
                         py-2.5 px-4 text-sm font-semibold text-white 
                         bg-gradient-to-r from-purple-600 to-indigo-600
                         rounded-lg hover:opacity-90 transition 
                         disabled:opacity-60"
            >
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>

            {/* Redirect */}
            <p className="text-center text-sm text-gray-600">
              Don’t have an account?{' '}
              <Link to="/register" className="text-purple-600 hover:underline font-medium">
                Create one
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
