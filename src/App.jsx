import Counter from "./Counter";
import "./App.css";
import Batsman from "./Batsman";
import ShowHideText from "./ShowHideText";
import UsersWithEffect from "./UsersWithEffect";

// const loadData = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   return await response.json();
// };

// const fetchPosts = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return await response.json();
// };

function App() {
  // const usersPromise = loadData();
  // const postsPromise = fetchPosts();

  function handleClick() {
    alert("I am clicked");
  }

  return (
    <>
      <h1>Vite + React</h1>

      {/* <Players /> */}

      {/* <Suspense fallback={<div>Posts are loading...</div>}>
        <Posts postsPromise={postsPromise} />
      </Suspense>

      <Suspense fallback={<div>Loading...</div>}>
        <Users usersPromise={usersPromise} />
      </Suspense> */}

      <Counter />

      <ShowHideText />

      <UsersWithEffect />

      {/* <button onClick="handleClick()">Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>

      <Batsman />
    </>
  );
}

export default App;

