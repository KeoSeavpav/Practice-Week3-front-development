import { useState } from "react";

/* Child component */
function TodoItem({ text, onRemove }) {
  return (
    <li>
      {text}
      <button onClick={onRemove} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </li>
  );
}

function App() {
  const [list, setList] = useState(["Eat", "Sleep", "Code"]);
  const [input, setInput] = useState("");

  function addTask() {
    if (input.trim() === "") return;
    setList([...list, input]);
    setInput("");
  }

  function deleteTask(index) {
    setList(list.filter((_, i) => i !== index));
  }

  return (
    <>
      <h1>My Task List</h1>
      <p>Total tasks: {list.length}</p>

      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {list.map((item, index) => (
          <TodoItem
            key={index}
            text={item}
            onRemove={() => deleteTask(index)}
          />
        ))}
      </ul>
    </>
  );
}

export default App;
