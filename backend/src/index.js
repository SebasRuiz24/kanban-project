require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const boardsRoutes = require('./routes/boards');
const columnsRoutes = require('./routes/columns');
const tasksRoutes = require('./routes/tasks');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/kanban_db';
mongoose.connect(MONGO).then(()=>console.log('MongoDB conectado'))
  .catch(err=>console.error('Mongo error', err));

app.use('/api/auth', authRoutes);
app.use('/api/boards', boardsRoutes);
app.use('/api/columns', columnsRoutes);
app.use('/api/tasks', tasksRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Server listening on', PORT));
