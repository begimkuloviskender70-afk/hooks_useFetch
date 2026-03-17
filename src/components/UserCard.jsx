import "./UserCard.css";
function UserCard({ user }) {

  return (
    <div className="user-card">
      <p><b>First name:</b> {user.firstName}</p>
      <p><b>Last name:</b> {user.lastName}</p>
      <p><b>Age:</b> {user.age}</p>
      <p><b>Email:</b> {user.email}</p>
    </div>
  );

}

export default UserCard;