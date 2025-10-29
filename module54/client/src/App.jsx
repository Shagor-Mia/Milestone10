import "./App.css";
import User from "./components/User";

const fetchPromise = fetch("http://localhost:3000/users").then((data) =>
  data.json()
);

function App() {
  return (
    <div>
      <h1>App</h1>
      <User fetchPromise={fetchPromise} />
    </div>
  );
}

export default App;
