import React from 'react';
import './App.css';
import NavBar from './components/nav-bar';
import 'h8k-components';

const title: string = "Navigation Bar";

const App: React.FC = () => {
  return (
    <div>
      <h8k-navbar header={title} />
      <NavBar />
    </div>
  );
};

export default App;
