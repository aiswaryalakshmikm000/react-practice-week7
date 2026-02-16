import axios from 'axios';
import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('/api/users');
        setUsers(res.data);

        //const res = await fetch('/api/users')
        // const data = await res.json()
        // setUsers(data)

      } catch (err) {
        setError("Failed to fetch users");
        console.error(err);
      }
    };
    fetchUsers();
  }, []); //when component loads only

  if (error) return <p>{error}</p>;

  return <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>;
}

export default UserList