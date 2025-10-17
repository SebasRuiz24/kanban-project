import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import api from '../api';

export default function Board({ boardId }){
  const [columns, setColumns] = useState([]);

  useEffect(()=>{
    async function load(){
      const res = await api.get(`/boards/${boardId}`);
      setColumns(res.data.columns || []);
    }
    load();
  },[boardId]);

  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const newCols = columns.map(c => ({ ...c, tasks: Array.from(c.tasks || []) }));
    const from = newCols.find(c => c._id === source.droppableId);
    const to = newCols.find(c => c._id === destination.droppableId);
    const [moved] = from.tasks.splice(source.index, 1);
    to.tasks.splice(destination.index, 0, moved);
    setColumns(newCols);

    // persistir cambio en task
    await api.put(`/tasks/${draggableId}`, { column: destination.droppableId, position: destination.index });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{display:'flex', gap: '12px', padding: 12}}>
        {columns.map(col=> (
          <Droppable droppableId={col._id} key={col._id}>
            {(provided)=> (
              <div ref={provided.innerRef} {...provided.droppableProps} style={{background:'#f0f0f0', padding:8, width:280, borderRadius:6}}>
                <h4>{col.title}</h4>
                {col.tasks.map((t, idx)=> (
                  <Draggable draggableId={t._id} index={idx} key={t._id}>
                    {(prov)=> (
                      <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps} style={{padding:8, marginBottom:8, background:'#fff', borderRadius:4, ...prov.draggableProps.style}}>
                        <strong>{t.title}</strong>
                        <div style={{fontSize:12}}>{t.description}</div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
