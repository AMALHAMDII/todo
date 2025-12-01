import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/todoSlice.js";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const filtered =
    filter === "done"
      ? tasks.filter((t) => t.isDone)
      : filter === "not-done"
      ? tasks.filter((t) => !t.isDone)
      : tasks;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => dispatch(setFilter("all"))}>Toutes</button>
        <button onClick={() => dispatch(setFilter("done"))} style={{ marginLeft: 10 }}>
          Faites
        </button>
        <button onClick={() => dispatch(setFilter("not-done"))} style={{ marginLeft: 10 }}>
          Non faites
        </button>
      </div>

      {filtered.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
