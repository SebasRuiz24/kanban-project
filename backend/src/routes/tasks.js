const express = require('express');
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const Column = require('../models/Column');
const router = express.Router();

// Crear tarea dentro de una columna
router.post('/:columnId', auth, async (req,res)=>{
  const { title, description, dueDate } = req.body;
  const column = await Column.findById(req.params.columnId);
  if (!column) return res.status(404).json({ message: 'Columna no encontrada' });
  const task = new Task({
    title,
    description,
    dueDate: dueDate || null,
    position: column.tasks.length,
    column: column._id,
    board: column.board,
    createdBy: req.user.id
  });
  await task.save();
  column.tasks.push(task._id);
  await column.save();
  res.json(task);
});

// Actualizar tarea (mover entre columnas o editar campos)
router.put('/:id', auth, async (req,res)=>{
  const { title, description, column: newColumnId, position, dueDate } = req.body;
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });

  if (newColumnId && (!task.column || task.column.toString() !== newColumnId)) {
    // remover de columna antigua
    if (task.column) await Column.findByIdAndUpdate(task.column, { $pull: { tasks: task._id } });
    // insertar en nueva columna
    await Column.findByIdAndUpdate(newColumnId, { $push: { tasks: { $each: [task._id], $position: position ?? 0 } } });
    task.column = newColumnId;
  }

  if (title != null) task.title = title;
  if (description != null) task.description = description;
  if (dueDate != null) task.dueDate = dueDate;
  if (position != null) task.position = position;

  await task.save();
  res.json(task);
});

// Eliminar tarea
router.delete('/:id', auth, async (req,res)=>{
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });
  if (task.column) await Column.findByIdAndUpdate(task.column, { $pull: { tasks: task._id } });
  await task.remove();
  res.json({ message: 'Tarea eliminada' });
});

module.exports = router;
