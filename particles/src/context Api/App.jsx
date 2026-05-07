import Child from "./components/Child";
import { UserContext } from "./context/UserContext";

function App() {
  return (
    <UserContext.Provider value="Ak">
      <h1> Context API </h1>

      <Child />
    </UserContext.Provider>
  );
}

export default App;