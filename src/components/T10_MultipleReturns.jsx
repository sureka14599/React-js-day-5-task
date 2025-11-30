import React from 'react';

function MultipleReturns({ time }) {

  if (time < 12) {
    return <p style={{ color: 'blue' }}>Good **Morning** ☀️</p>;
  } 
  
  if (time < 18) {
    return <p style={{ color: 'orange' }}>Good **Afternoon** 🌤️</p>;
  } 
  
  return <p style={{ color: 'purple' }}>Good **Evening** 🌙</p>;
}
export default MultipleReturns;