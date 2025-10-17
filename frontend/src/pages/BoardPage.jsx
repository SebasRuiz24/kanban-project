import React, { useEffect, useState } from 'react';
import api from '../api';
import Board from '../components/Board';

export default function BoardPage(){
  const [board, setBoard] = useState(null);

  useEffect(()=>{
    async function load(){
      const res = await api.get('/boards');
      if (res.data.length === 0){
        const b = await api.post('/boards', { title: 'Mi Tablero' });
        setBoard(b.data);
      } else setBoard(res.data[0]);
    }
    load();
  },[]);

  if (!board) return <div>Cargando...</div>;
  return <Board boardId={board._id} />
}
