import React, { useEffect, useState } from "react";
import API from "../api"; // ✅ Use your centralized axios instance
import TodoItem from "./TodoItem";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newText, setNewText] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [newDueTime, setNewDueTime] = useState("");

  // ✅ Fetch all todos
  const fetchTodos = async () => {
    try {
      const { data } = await API.get("/api/todos", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setTodos(data);
    } catch (err) {
      console.error("Error fetching todos:", err);
      alert("Failed to fetch tasks. Please log in again.");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ Add new todo
  const handleAdd = async () => {
    if (!newText.trim()) return alert("Please enter a task title");

    try {
      await API.post(
        "/api/todos",
        { text: newText, dueDate: newDueDate, dueTime: newDueTime },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      setNewText("");
      setNewDueDate("");
      setNewDueTime("");
      fetchTodos();
    } catch (err) {
      console.error("Error adding todo:", err);
      alert("Failed to add task.");
    }
  };

  // ✅ Delete todo
  const handleDelete = async (id) => {
    try {
      await API.delete(`/api/todos/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchTodos();
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  // ✅ Update todo
  const handleUpdate = async (id, updatedData) => {
    try {
      await API.put(`/api/todos/${id}`, updatedData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchTodos();
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📝 Task Manager</h2>

      {/* Add new task form */}
      <div className="mb-4 bg-gray-100 p-4 rounded-xl shadow">
        <input
          type="text"
          placeholder="Task title"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />

        <input
          type="date"
          value={newDueDate}
          onChange={(e) => setNewDueDate(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />

        <input
          type="time"
          value={newDueTime}
          onChange={(e) => setNewDueTime(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </div>

      {/* Todo list */}
      {todos.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks yet</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;
