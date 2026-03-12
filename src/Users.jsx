import { use } from "react";
import User from "./User.jsx";

export default function Users({ usersPromise }) {
  const users = use(usersPromise);
  console.log(users);
  return (
    <div className="card">
      <h3>Users: {users.length}</h3>
      {users.map((user) => (
        <User key={user.id} user={user} />
      ))}
    </div>
  );
}
