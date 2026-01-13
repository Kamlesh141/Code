import React, { useState } from 'react';

const Demo = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(!isLoggedIn); // toggle login state
  };

  return (
    <div>
      {/* Conditional Rendering */}
      {isLoggedIn ? (<h1>Welcome, User!</h1>) :
       (<h1>Please Login</h1>)}

      <button onClick={handleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
};

export default Demo;
