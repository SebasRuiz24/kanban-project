const mongoose = require('mongoose');
const BoardSchema = new mongoose.Schema({
  title: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  columns: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Column' }]
}, { timestamps: true });
module.exports = mongoose.model('Board', BoardSchema);
