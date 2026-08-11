import StudentCard from "./StudentCard"

function StudentList({ students, showStudents, loading }) {
  return (
    <div style={{ padding: '20px', flex: 1, backgroundColor: '#0f172a', borderRadius: '1rem', color: '#cbd5e1', boxShadow: '0 20px 40px rgba(15, 23, 42, 0.25)' }}>
      <h2 style={{ marginTop: 0, marginBottom: '1rem', color: '#f8fafc' }}>Student Records</h2>
      {showStudents ? (
        loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem 0', gap: '0.75rem' }} role="status">
            <div style={{ width: '3rem', height: '3rem', border: '0.35rem solid rgba(255,255,255,0.2)', borderTopColor: '#38bdf8', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            <span style={{ color: '#cbd5e1' }}>Loading student records...</span>
          </div>
        ) : students.length > 0 ? (
          students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))
        ) : (
          <p>No student records found.</p>
        )
      ) : (
        <p>Student section is hidden.</p>
      )}
    </div>
  )
}

export default StudentList;