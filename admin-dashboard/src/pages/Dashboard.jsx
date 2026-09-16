import { Link, Outlet } from "react-router-dom";
function Dashboard() {
 return (
 <div style={{ padding: "20px" }}>
 <h1>Admin Dashboard</h1>
 <h3>Student Statistics</h3>
 <ul>
 <li>Total Students: 250</li>
 <li>Courses: 12</li>
 <li>Active Users: 180</li>
 </ul>
<nav style={{ marginBottom: "20px" }}>
 <Link to="students">
 Students
 </Link>
 {" | "}
 <Link to="reports">
 Reports
 </Link>
 </nav>
 <Outlet />
 </div>
 );
}
export default Dashboard;