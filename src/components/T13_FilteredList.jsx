import React from 'react';

function FilteredList() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const evenNumbers = numbers.filter(num => num % 2 === 0);

  return (
    <div>
      <h4>Even Numbers Only:</h4>
      <ul>
        {/* Map over the filtered array */}
        {evenNumbers.map((num) => (
          <li key={num} style={{ color: 'darkred' }}>
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default FilteredList;