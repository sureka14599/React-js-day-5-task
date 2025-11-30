import React from 'react';

function ConditionalTernary({ isLoggedIn }) {
  return (
    <div>
      <h4>Conditional Ternary Operator:</h4>
      {/* (condition) ? (render if true) : (render if false) */}
      <p style={{ fontWeight: 'bold' }}>
        {isLoggedIn ? "Welcome" : "Please Log In"}
      </p>
    </div>
  );
}
export default ConditionalTernary;