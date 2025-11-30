import React from 'react';

function ConditionalAND({ isLoggedIn }) {
  return (
    <div>
      <h4>Conditional && Operator:</h4>
      {/* If isLoggedIn is true, the expression after && is returned/rendered */}
      {isLoggedIn && <p style={{ color: 'green' }}>**Hello, User!**</p>}
      {!isLoggedIn && <p>Please authenticate to see the greeting.</p>}
    </div>
  );
}
export default ConditionalAND;