import React from 'react';

function EmptyList({ items }) {
  return (
    <div>
      <h4>Empty List Check:</h4>
      {/* Check the list length before attempting to map */}
      {items && items.length > 0 ? (
        <ul>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      ) : (
        <p style={{ fontStyle: 'italic', color: 'orange' }}>**No items available**</p>
      )}
    </div>
  );
}
export default EmptyList;