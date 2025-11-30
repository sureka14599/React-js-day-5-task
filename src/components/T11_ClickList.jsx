import React from 'react';

function ClickList() {
  const items = ["Laptop", "Monitor", "Keyboard", "Mouse"];

  const handleItemClick = (item) => {
    alert(`You clicked on the item: ${item}`);
  };

  return (
    <div>
      <h4>Clickable Items:</h4>
      <ul>
        {items.map((item, index) => (
          <li 
            key={index} 
            onClick={() => handleItemClick(item)} // Pass the item to the handler
            style={{ cursor: 'pointer', textDecoration: 'underline' }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ClickList;