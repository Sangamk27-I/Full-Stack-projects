import React from 'react'
import { useParams } from 'react-router-dom'
import students from '../data/students'

export const StudentDetail = () => {
  const { id } = useParams()
  const student = students.find((s) => s.id == parseInt(id))

  if (!student) {
    return <div>Student not found</div>
  }

  return (
    <div>
      <h1>{student.name}</h1>
      <p>Email: {student.email}</p>
      <p>Age: {student.age}</p>
    </div>
  )
}
