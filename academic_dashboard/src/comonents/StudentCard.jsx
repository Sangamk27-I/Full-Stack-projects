function StudentCard({ student }) {
  return (
    <div
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '1rem',
        padding: '1.25rem',
        marginBottom: '1rem',
        backgroundColor: '#ffffff',
        color: '#0f172a'
      }}
    >
      <h3 style={{ margin: 0, marginBottom: '0.5rem', textAlign: 'center' }}>{student.name}</h3>
      <p style={{ margin: '0.25rem 0' }}><strong>Age:</strong> {student.age}</p>
      <p style={{ margin: '0.25rem 0' }}><strong>Course:</strong> {student.course}</p>
      <p style={{ margin: '0.25rem 0' }}><strong>Grade:</strong> {student.grade}</p>
    </div>
  )
}
export default StudentCard;