const mongoose = require('mongoose');
const ColumnSchema = new mongoose.Schema({
  title: String,
  position: Number,
  board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board' },
  tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }]
}, { timestamps: true });
module.exports = mongoose.model('Column', ColumnSchema);
