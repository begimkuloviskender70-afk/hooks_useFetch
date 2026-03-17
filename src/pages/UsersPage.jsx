import { useState } from "react";
import useFetch from "../hooks/useFetch";
import UserCard from "../components/UserCard";
import "./UsersPage.css";

function UsersPage() {

  const { data: users, loading, error } = useFetch("https://dummyjson.com/users")

  const [minAge, setMinAge] = useState("")

  if (loading) {
    return <p className="empty">Loading users...</p>;
  }

  if (error) {
    return <p className="empty">Something went wrong</p>;
  }

  const filteredUsers = users.filter(user =>
    minAge === "" ? true : user.age >= Number(minAge)
  )

  return (
    <div className="container">

      <h2 className="title">Users</h2>

      <div className="filter">
        <label>Show users older than:</label>
        <input
          type="number"
          value={minAge}
          onChange={(e) => setMinAge(e.target.value)}
        />
      </div>

      {filteredUsers.length === 0 ? (
        <p className="empty">No users found</p>
      ) : (
        <div className="users">
          {filteredUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}

    </div>
  );

}

export default UsersPage;