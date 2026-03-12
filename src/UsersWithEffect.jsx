import { useEffect, useState } from "react";

export default function UsersWithEffect() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchUsers = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const userData = await response.json();
      setUsers(userData);
    } catch (error) {
      setErrorMessage("Could not load users. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="card">
      <h3>Task 3: API Data Fetching with useEffect</h3>

      {isLoading && <p>Loading users...</p>}

      {errorMessage && <p>{errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <ul style={{ textAlign: "left" }}>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.company.name} - {user.address.city}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
