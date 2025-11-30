import React from 'react';

function ListOfObjects() {
  const users = [
    { id: 101, name: "Sanjay", age: 28 },
    { id: 102, name: "Priya", age: 35 },
    { id: 103, name: "Arun", age: 41 },
  ];

  return (
    <div>
      <h4>User List:</h4>
      {users.map((user) => (
        // Using the unique 'id' property as the key (BEST PRACTICE)
        <div key={user.id} style={{ border: '1px solid #ccc', margin: '5px', padding: '5px' }}>
          **{user.name}** is {user.age} years old.
        </div>
      ))}
    </div>
  );
}
export default ListOfObjects;