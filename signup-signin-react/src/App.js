import React, { useState } from 'react';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';

const App = () => {
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div className="app">
      <div className="auth-container">
        <h2 className="auth-header">
          {isSigningUp ? "Create Your Account" : "Welcome Back"}
        </h2>
        <p className="auth-message">
          {message || (isSigningUp
            ? "Already have an account? Login below."
            : "Don't have an account? Register below.")}
        </p>

        <div className="forms-wrapper">
          {isSigningUp ? 
            <SignUp setMessage={setMessage} /> : 
            <SignIn setMessage={setMessage} />}
        </div>

        <button 
          className="toggle-btn" 
          onClick={() => {
            setIsSigningUp(!isSigningUp);
            setMessage('');
          }}
        >
          {isSigningUp ? "Sign In" : "Sign Up"}
        </button>
      </div>
    </div>
  );
};

export default App;
