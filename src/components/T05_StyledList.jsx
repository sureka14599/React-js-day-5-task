import React from 'react';

function StyledList() {
  const fruits = [
    { name: "Apple", color: "red" },
    { name: "Banana", color: "yellow" },
    { name: "Grape", color: "purple" },
  ];

  return (
    <div>
      <h4>Colorful Fruits:</h4>
      <ul>
        {fruits.map((fruit, index) => (
          <li 
            key={index} 
            style={{ color: fruit.color, fontWeight: 'bold' }}
          >
            {fruit.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default StyledList;