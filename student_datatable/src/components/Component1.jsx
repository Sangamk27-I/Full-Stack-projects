import { useEffect, useState } from "react";

export const Component = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        console.log("hey i got the info", data);
      })
      .catch((err) => {
        setError(err.message || "Failed to load users");
      })
    .finally(()=>{
        setLoader(false);
    });
  }, []);

  if (error) {
    return <h2>ERROR: {error}</h2>;
  }
  if (loader) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h2>User List</h2>
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};
