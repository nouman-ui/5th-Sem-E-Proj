import React from "react"

const Card = ({ title, children, className = "" }) => {
  return (
    <div className={`bg-white shadow-md rounded-2xl p-5 border border-gray-200 ${className}`}>
      {title && <h2 className="text-lg font-semibold mb-3 text-gray-800">{title}</h2>}
      {children}
    </div>
  )
}

export default Card
