function Sidebar() {
  return (
    <aside style={{
      width: '220px',
      minHeight: '560px',
      backgroundColor: '#e2e8f0',
      color: '#0f172a',
      padding: '1.5rem',
      borderRadius: '1rem',
      boxShadow: '0 20px 40px rgba(15, 23, 42, 0.15)'
    }}>
      <h3 style={{ marginTop: 0, marginBottom: '1rem', color: '#0f172a' }}>Menu</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#475569' }}>
        <li style={{ marginBottom: '0.75rem' }}>Home</li>
        <li style={{ marginBottom: '0.75rem' }}>Students</li>
        <li style={{ marginBottom: '0.75rem' }}>Courses</li>
        <li>Settings</li>
      </ul>
    </aside>
  )
}
export default Sidebar;