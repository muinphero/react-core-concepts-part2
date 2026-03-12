import { useState } from "react";
export default function Batsman() {
  let [runs, setRuns] = useState(0);
  let [sixes, setSixes] = useState(0);
  const handleSingle = () => {
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
  };
  const handleSix = () => {
    const udpatedSixes = sixes + 1;
    setSixes(udpatedSixes);
    const updatedRuns = runs + 6;
    setRuns(updatedRuns);
  };

  return (
    <div>
      <h3>Player: Bangla Batsman</h3>
      <small>Sixes: {sixes}</small>
      {runs >= 50 && <p>your score: 50</p>}
      <h1>Score: {runs}</h1>
      <button onClick={handleSingle}>Single</button>
      <button>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
