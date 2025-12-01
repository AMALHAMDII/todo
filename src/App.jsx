import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>ToDo App (Redux Toolkit)</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
