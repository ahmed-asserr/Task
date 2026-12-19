const mongoose = require('mongoose')

const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3
  },
  amount: {
    type: Number,
    required: true,
    validate(value) {
      if (value <= 0) {
        throw new Error('Amount must be greater than 0')
      }
    }
  },
  category: {
    type: String,
    required: true,
    trim: true,
    lowercase: true // e.g. food, transport, bills, shopping, other
  },
  notes: {
    type: String,
    trim: true,
    default: ''
  },
  isPaid: {
    type: Boolean,
    default: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  }
})

const Expense = mongoose.model('Expense', expenseSchema)

module.exports = Expense
