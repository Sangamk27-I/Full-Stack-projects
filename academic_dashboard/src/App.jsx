import { useEffect, useState } from "react"
import Header from "./comonents/Header"
import Sidebar from "./comonents/Sidebar"
import StudentList from "./comonents/StudentList"
import Footer from "./comonents/Footer"

const students = [
  {
    id: 1,
    name: "Arshpreet Singh",
    age: 20,
    course: "Computer Science Engineering",
    grade: "A",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    age: 21,
    course: "Electronics Engineering",
    grade: "B+",
  },
  {
    id: 3,
    name: "Simran Kaur",
    age: 19,
    course: "Information Technology",
    grade: "A+",
  },
]

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f172a', color: '#e2e8f0', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', gap: '1rem', padding: '1rem', maxWidth: '1240px', margin: '0 auto' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <StudentList students={students} showStudents={true} loading={loading} />
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default App
