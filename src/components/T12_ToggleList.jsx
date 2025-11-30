import React, { useState } from 'react';

function ToggleList() {
  const [isVisible, setIsVisible] = useState(true);
  const items = ["Item A", "Item B", "Item C"];

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={handleToggle}>
        {isVisible ? 'Hide List' : 'Show List'}
      </button>

      {/* 3. Conditionally render the list based on state */}
      {isVisible && (
        <ul>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      )}
    </div>
  );
}
export default ToggleList;