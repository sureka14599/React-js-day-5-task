import React from 'react';

function ConditionalList() {
  const tasks = [
    { id: 1, text: "Write report", completed: true },
    { id: 2, text: "Review PR", completed: false },
    { id: 3, text: "Deploy update", completed: true },
  ];

  return (
    <div>
      <h4>Tasks List:</h4>
      <ul>
        {tasks.map((task) => (
          <li 
            key={task.id} 
            style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'gray' : 'black' }}
          >
            {task.text} {task.completed && ' (Completed)'}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ConditionalList;