// src/App.js
import React from 'react';
import Card from './components/Card';

function App() {
  return (
    <div className="App">
      <h1>Card Component Example</h1>

      <Card>
        <h2>Title Inside Card</h2>
        <p>This is a paragraph inside the card.</p>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>

      <Card>
        <img src="https://via.placeholder.com/150" alt="Example" />
      </Card>
    </div>
  );
}

export default App;
