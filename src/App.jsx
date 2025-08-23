import React, { useState } from 'react';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [currentPage, setCurrentPage] = useState('signup');

  const switchToSignIn = () => {
    setCurrentPage('signin');
  };

  const switchToSignUp = () => {
    setCurrentPage('signup');
  };

  return (
    <div className="App">
      {currentPage === 'signup' ? (
        <SignUp onSwitchToSignIn={switchToSignIn} />
      ) : (
        <SignIn onSwitchToSignUp={switchToSignUp} />
      )}
    </div>
  );
}

export default App;