import React from 'react'
import students from '../data/students'//move to 2 directory up

export const Students = () => {
  return (
    <div>
        <h1>Student Directory</h1>
        {students.map((student)=>{
            <div>
             <Link to={`/students/${student.id}`}>{student.name}</Link>
            </div>
        })}
    </div>
  )
}
