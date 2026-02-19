import React, { useState, useEffect } from "react"
import axios from "axios"
import { useAuth } from "../context/AuthContext"
import { LogOut, Edit3 } from "lucide-react"

const API_BASE_URL = "http://localhost:5000"

const Profile = () => {
  const { user, setUser, logout } = useAuth()
  const [message, setMessage] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    fitnessGoal: "",
  })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState("")

  useEffect(() => {
    if (user && user.profile) {
      setFormData({
        name: user.profile.name || "",
        age: user.profile.age || "",
        gender: user.profile.gender || "",
        height: user.profile.height || "",
        weight: user.profile.weight || "",
        fitnessGoal: user.profile.fitnessGoal || "",
      })
      setPreview(user.profile.image ? `${API_BASE_URL}/uploads/${user.profile.image}` : "")
    }
  }, [user])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    try {
      const token = localStorage.getItem("token")
      const data = new FormData()
      Object.keys(formData).forEach((key) => data.append(key, formData[key]))
      if (image) data.append("image", image)

      const response = await axios.put(`${API_BASE_URL}/api/auth/profile`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      })

      setMessage("✅ Profile updated successfully!")
      setUser(response.data)
      setImage(null)
    } catch (error) {
      console.error("Profile update error:", error)
      setMessage("❌ " + (error.response?.data?.message || error.message))
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <p className="mt-4 text-gray-700 text-sm">Loading profile...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-purple-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="bg-purple-600 p-6 text-white">
          <h1 className="text-2xl font-bold">Your Profile</h1>
          <p className="text-sm opacity-90">Manage your personal information & fitness goals</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {message && (
            <div
              className={`text-sm p-4 rounded-md text-center font-medium ${
                message.includes("❌")
                  ? "bg-red-100 text-red-700 border border-red-200"
                  : "bg-green-100 text-green-700 border border-green-200"
              }`}
            >
              {message}
            </div>
          )}

          {/* ✅ IMAGE SECTION UPDATED - Icon inside circle */}
<div className="flex flex-col items-center mb-6 relative">
  
  <div className="relative group">
    {preview ? (
      <img
        src={preview}
        alt="Profile"
        className="h-32 w-32 rounded-full object-cover border border-gray-300"
      />
    ) : (
      <div className="h-32 w-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
        No Image
      </div>
    )}

    {/* ICON inside circle */}
    <label
      htmlFor="profileImage"
      className="
        absolute bottom-1 right-1 
        bg-purple-600 text-white 
        p-2 rounded-full cursor-pointer 
        hover:bg-purple-700 transition
        shadow-md
      "
    >
      <Edit3 className="w-4 h-4" />
    </label>

    {/* HIDDEN INPUT */}
    <input
      id="profileImage"
      type="file"
      accept="image/*"
      className="hidden"
      onChange={handleImageChange}
    />
  </div>

</div>


          {/* Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={user.username}
                disabled
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Age</label>
              <input
                name="age"
                type="number"
                min="10"
                max="100"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Height (cm)</label>
              <input
                name="height"
                type="number"
                min="100"
                max="250"
                value={formData.height}
                onChange={handleChange}
                placeholder="Height in cm"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Weight (kg)</label>
              <input
                name="weight"
                type="number"
                step="0.1"
                min="30"
                max="300"
                value={formData.weight}
                onChange={handleChange}
                placeholder="Weight in kg"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Fitness Goal</label>
              <select
                name="fitnessGoal"
                value={formData.fitnessGoal}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="">Select Goal</option>
                <option value="weight loss">Weight Loss</option>
                <option value="muscle gain">Muscle Gain</option>
                <option value="maintenance">Maintenance</option>
                <option value="endurance">Endurance</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              <Edit3 className="w-4 h-4" /> Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Profile
