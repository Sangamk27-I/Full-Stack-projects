import {useEffect, useState} from "react";

export const Component2 = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loader, setLoader] = useState(true);
  useEffect(() => {
    fetchUsers();
  },[])
async function fetchUsers(){
    try {
         const response =await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );
    const data = await response.json();
    setUsers(data);
}catch(err){
    setError(err)
}
setLoader(false)
}
}