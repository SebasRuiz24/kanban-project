const mongoose = require('mongoose');
const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  dueDate: Date,
  position: Number,
  column: { type: mongoose.Schema.Types.ObjectId, ref: 'Column' },
  board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
module.exports = mongoose.model('Task', TaskSchema);
