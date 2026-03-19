import './App.css';
import SimpleCounter from './components/SimpleCounter';
import { useState } from 'react';
import ColorChanger from './components/ColorChanger';
import TextDisplay from './components/TextDisplay';
import PasswordToggle from './components/PasswordToggle';
import UserStatus from './components/UserStatus';

function App() {

  return (
    <div className="App">
    <SimpleCounter />
    <ColorChanger />
    <TextDisplay />
    <PasswordToggle />
    <UserStatus />
    </div>
  );
}

export default App;
