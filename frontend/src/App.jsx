import React, { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import BoardPage from './pages/BoardPage';

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('board');

  if (!token) return (
    <div style={{padding:20}}>
      <h2>Kanban - Demo</h2>
      <Register onRegistered={(t)=>{ setToken(t); localStorage.setItem('token', t); }} />
      <hr />
      <Login onLogged={(t)=>{ setToken(t); localStorage.setItem('token', t); }} />
    </div>
  );

  return <BoardPage />
}
