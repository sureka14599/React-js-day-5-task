import React from 'react';

function BasicList() {
  const numbers = [10, 20, 30, 40, 50];

  return (
    <div>
      <h4>Basic Numbers:</h4>
      <ul>
        {/* Using map() to render the array */}
        {numbers.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>
    </div>
  );
}
export default BasicList;