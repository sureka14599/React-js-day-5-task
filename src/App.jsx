import React from 'react';

import BasicList from './components/T02_BasicList.jsx';
import ListWithKeys from './components/T03_ListWithKeys.jsx';
import ListOfObjects from './components/T04_ListOfObjects.jsx';
import StyledList from './components/T05_StyledList.jsx';
import ConditionalAND from './components/T06_ConditionalAND.jsx';
import ConditionalTernary from './components/T07_ConditionalTernary.jsx';
import ConditionalList from './components/T08_ConditionalList.jsx';
import EmptyList from './components/T09_EmptyList.jsx';
import MultipleReturns from './components/T10_MultipleReturns.jsx';
import ClickList from './components/T11_ClickList.jsx';
import ToggleList from './components/T12_ToggleList.jsx';
import FilteredList from './components/T13_FilteredList.jsx';

export default function App() {

  const listOne = ["A", "B", "C"];
  const listTwo = [];
  
  const userStatus = true; 

  const currentHour = new Date().getHours(); 

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>React List and Conditional Rendering Tasks</h1>
      
      {/* Task 1: Introduction (See comment block above) */}
      <h2>1. List Rendering Introduction</h2>
      <p>Lists are rendered using the `Array.prototype.map()` method in JSX. See the initial notes for details.</p>
      <hr />

      <h2>2. Basic List Rendering</h2>
      <BasicList />
      <hr />

      <h2>3. List with Keys</h2>
      <ListWithKeys />
      <hr />

      <h2>4. List of Objects</h2>
      <ListOfObjects />
      <hr />

      <h2>5. List with Inline Styling</h2>
      <StyledList />
      <hr />

      <h2>6. Conditional Rendering with &&</h2>
      <ConditionalAND isLoggedIn={userStatus} />
      <ConditionalAND isLoggedIn={false} />
      <hr />

      <h2>7. Conditional Rendering with Ternary Operator</h2>
      <ConditionalTernary isLoggedIn={userStatus} />
      <ConditionalTernary isLoggedIn={false} />
      <hr />

      <h2>8. List with Conditional Rendering</h2>
      <ConditionalList />
      <hr />

      <h2>9. Rendering Empty Lists</h2>
      <EmptyList items={listOne} />
      <EmptyList items={listTwo} />
      <hr />

      <h2>10. Multiple Returns Based on Condition</h2>
      <p>Current Time (Hour: {currentHour})</p>
      <MultipleReturns time={currentHour} />
      <hr />

      <h2>11. List with Click Event</h2>
      <ClickList />
      <hr />

      <h2>12. Toggle List Items (Uses useState)</h2>
      <ToggleList />
      <hr />

      <h2>13. Filtered List Rendering</h2>
      <FilteredList />
      <hr />

    </div>
  );
}