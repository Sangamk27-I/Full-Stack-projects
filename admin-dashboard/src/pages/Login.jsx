import { useNavigate } from "react-router-dom";

function Login({ setIsAuthenticated }) {
 const navigate = useNavigate();

 function handleLogin() {
 setIsAuthenticated(true);
 navigate("/dashboard");
 }
 return (
 <div style={{ padding: "20px" }}>
 <h1>Admin Login</h1>
 <button onClick={handleLogin}>
 Login
 </button>
 </div>
 );
}
export default Login;