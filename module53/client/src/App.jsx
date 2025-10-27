import "./App.css";
import Users from "./components/Users";

const fetchPromise = fetch("http://localhost:3000/users").then((res) =>
  res.json()
);

function App() {
  return (
    <>
      <h1>Users management</h1>
      <Users users={fetchPromise} />
    </>
  );
}

export default App;
