import { useState } from "react";

export default function ShowHideText() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible((currentVisibility) => !currentVisibility);
  };

  return (
    <div className="card">
      <h3>Task 2: Show/Hide Text</h3>
      <button onClick={toggleVisibility}>{isVisible ? "Hide" : "Show"}</button>
      {isVisible && <p>Hello, React Learner!</p>}
    </div>
  );
}
