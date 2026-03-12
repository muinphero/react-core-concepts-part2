import { useEffect, useState } from "react";
export default function Players() {
  const [plauyers, setPlayers] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setPlayers(data));
  }, []);

  return (
    <div className="card">
      <h2>Players: {plauyers.length}</h2>
      <ol>
        {plauyers.map((player) => (
          <div key={player.id}>
            <li>{player.name}</li>
          </div>
        ))}
      </ol>
    </div>
  );
}
