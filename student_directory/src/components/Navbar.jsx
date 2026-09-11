import React from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <nav>
        <Link to="/students">Students</Link>
        <Link to="/add-student">Add Student</Link>
    </nav>
  )
}
