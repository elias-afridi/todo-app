import React from 'react'

const Navbar = () => {
  return (
    <div className="bg-gray-100 px-4 py-3 shadow-md">
  <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between">
    {/* Logo */}
    <h1 className="text-xl font-semibold text-gray-800">TODO APP</h1>

    {/* Menu */}
    <ul className="flex flex-wrap gap-6 text-gray-700 text-sm sm:text-base mt-2 sm:mt-0">
      <li className="hover:text-blue-600 cursor-pointer">Home</li>
      <li className="hover:text-blue-600 cursor-pointer">About</li>
      <li className="hover:text-blue-600 cursor-pointer">Contact</li>
    </ul>
  </div>
</div>

  )
}

export default Navbar