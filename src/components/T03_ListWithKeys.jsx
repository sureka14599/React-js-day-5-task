import React from 'react';

function ListWithKeys() {
  const names = ["Alice", "Bob", "Charlie", "David"];

  return (
    <div>
      <h4>Names with Keys:</h4>
      <ul>
        {/* Using the item itself (if unique) or index as the key */}
        {names.map((name, index) => (
          // Using 'index' as the key here, which is acceptable if the list is static
          <li key={index}>Hello, **{name}**</li>
        ))}
      </ul>
    </div>
  );
}
export default ListWithKeys;