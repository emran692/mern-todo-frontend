import React, { useState } from "react";

const TodoItem = ({ todo, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");
  const [dueDate, setDueDate] = useState(todo.dueDate ? todo.dueDate.slice(0, 16) : "");

  const handleSave = () => {
    onUpdate(todo._id, { title, description, dueDate });
    setIsEditing(false);
  };

  // ✅ Safely handle missing assigned date
  const assignedDate = todo.assignedDate || todo.createdAt || todo.updatedAt || null;
  const formattedAssigned = assignedDate
    ? new Date(assignedDate).toLocaleString()
    : "Not Available";

  const formattedDue = todo.dueDate
    ? new Date(todo.dueDate).toLocaleString()
    : "Not Set";

  return (
    <div className="todo-card bg-white shadow p-4 rounded-xl mb-3 transition-all hover:shadow-lg">
      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task details"
            className="border p-2 rounded w-full mb-2"
          ></textarea>
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />

          <div className="flex justify-end gap-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold">{todo.title || todo.text}</h3>
          {todo.description && <p className="text-sm text-gray-600">{todo.description}</p>}

          <p className="text-xs text-gray-500 mt-2">
            🕒 Assigned: {formattedAssigned}
          </p>
          <p className="text-xs text-gray-500">📅 Due: {formattedDue}</p>

          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(todo._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
