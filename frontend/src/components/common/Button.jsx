import React from "react"

const Button = ({ children, onClick, type = "button", variant = "primary", className = "" }) => {
  const baseStyle = "px-4 py-2 rounded-md text-sm font-medium transition"
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    outline: "border border-indigo-600 text-indigo-600 hover:bg-indigo-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
