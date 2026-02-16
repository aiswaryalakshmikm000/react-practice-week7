import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null)

  const handleAdd = () => {
    if(task.trim() === "") return;
    if(todos.includes(task.trim())) return alert('task already exists')
    setTodos([task.trim(), ...todos]);
    setTask("");
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setTask(todos[index]);
    setEditIndex(index)
  }

  const handleSave= () => {
    if(task.trim() === '') return;
    const updated = [...todos];  //create the shallow copy as the direct mutation is not possible in react
    updated[editIndex] = task.trim();
    setTodos(updated);
    setTask('')
    setEditIndex(null)
  }

  return (
    <div>
      <h1>Todo App</h1>
      <input type="text" value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick= {editIndex === null ? handleAdd : handleSave }>{editIndex === null ? "Add" : "Save"}</button>

      <ul>
        {todos.map((todo, index) => {
          return <li key={index}>
            {todo} 
            <button onClick={() => handleEdit(index)}> Edit </button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        })}
      </ul>
    </div>
  );
}

