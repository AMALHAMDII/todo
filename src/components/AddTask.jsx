import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice.js";

function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === "") return;
    dispatch(addTask(text));
    setText("");
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Nouvelle tâche..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd} style={{ marginLeft: 10 }}>
        Ajouter
      </button>
    </div>
  );
}

export default AddTask;
