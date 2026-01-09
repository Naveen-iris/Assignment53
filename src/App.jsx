import React, { useState, useEffect } from 'react';
import './App.css'; 

// The Child Component
function MessageChild() {
  useEffect(() => {
    
    alert("The Child component is now rendered!");
  }, []);

  return (
    <div className="child-box">
      <h2>Child Component</h2>
      <p>The useEffect hook triggered the alert!</p>
    </div>
  );
}

// The Main Parent Component
function App() {
  const [showChild, setShowChild] = useState(false);

  return (
    <div className="container">
      <h1>React useEffect Lab</h1>
      
      <button 
        className="toggle-btn" 
        onClick={() => setShowChild(!showChild)}
      >
        {showChild ? "Hide Component" : "Show Component"}
      </button>

      {showChild && <MessageChild />}
    </div>
  );
}

export default App;