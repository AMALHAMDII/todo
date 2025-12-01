import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/todoSlice.js";
import { useState } from "react";

function Task({ task }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const saveEdit = () => {
    if (newDesc.trim() === "") return;
    dispatch(editTask({ id: task.id, newDesc }));
    setEditMode(false);
  };

  return (
    <div style={{ marginBottom: 10 }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {editMode ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            style={{ marginLeft: 10 }}
          />
          <button onClick={saveEdit} style={{ marginLeft: 10 }}>
            OK
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              marginLeft: 10,
              textDecoration: task.isDone ? "line-through" : "none",
            }}
          >
            {task.description}
          </span>

          <button style={{ marginLeft: 10 }} onClick={() => setEditMode(true)}>
            Modifier
          </button>
        </>
      )}
    </div>
  );
}

export default Task;
