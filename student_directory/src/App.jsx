import { useState } from 'react'
import{Link, Route, Routes} from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Students } from './components/Students'
import {StudentDetail} from './components/StudentDetail'
import { AddStudent } from './components/AddStudent'
import { PageNotFound } from './components/PageNotFound'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  )
}

export default App
