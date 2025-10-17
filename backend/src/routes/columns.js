const express = require('express');
const auth = require('../middleware/auth');
const Column = require('../models/Column');
const Board = require('../models/Board');
const router = express.Router();

// Crear columna
router.post('/:boardId', auth, async (req,res)=>{
  const { title } = req.body;
  const board = await Board.findById(req.params.boardId);
  if (!board) return res.status(404).json({ message: 'Board no encontrado' });
  const col = new Column({ title, board: board._id, position: board.columns.length, tasks: [] });
  await col.save();
  board.columns.push(col._id);
  await board.save();
  res.json(col);
});

// Editar columna
router.put('/:id', auth, async (req,res)=>{
  const { title, position } = req.body;
  const col = await Column.findById(req.params.id);
  if (!col) return res.status(404).json({ message: 'Columna no encontrada' });
  if (title) col.title = title;
  if (position != null) col.position = position;
  await col.save();
  res.json(col);
});

// Eliminar columna
router.delete('/:id', auth, async (req,res)=>{
  const col = await Column.findById(req.params.id);
  if (!col) return res.status(404).json({ message: 'Columna no encontrada' });
  await col.remove();
  res.json({ message: 'Columna eliminada' });
});

module.exports = router;
