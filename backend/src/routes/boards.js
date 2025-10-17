const express = require('express');
const auth = require('../middleware/auth');
const Board = require('../models/Board');
const Column = require('../models/Column');
const router = express.Router();

// Crear tablero (board)
router.post('/', auth, async (req,res)=>{
  const { title } = req.body;
  const board = new Board({ title, owner: req.user.id, columns: [] });
  await board.save();
  res.json(board);
});

// Obtener tableros del usuario (populate columnas y tareas)
router.get('/', auth, async (req,res)=>{
  const boards = await Board.find({ owner: req.user.id }).populate({ path: 'columns', populate: { path: 'tasks' } });
  res.json(boards);
});

// Obtener tablero por id
router.get('/:id', auth, async (req,res)=>{
  const board = await Board.findById(req.params.id).populate({ path: 'columns', populate: { path: 'tasks' } });
  if (!board) return res.status(404).json({ message: 'Board no encontrado' });
  res.json(board);
});

module.exports = router;
