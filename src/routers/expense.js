const express = require('express')
const Expense = require('../models/expense')
const auth = require('../middleware/auth')

const router = new express.Router()

// Create expense (owner is always forced to the authenticated user)
router.post('/expenses', auth, async (req, res) => {
  try {
    const expense = new Expense({ ...req.body, owner: req.user._id })
    await expense.save()
    res.status(201).send(expense)
  } catch (e) {
    res.status(400).send({ error: e.message })
  }
})

// Get all my expenses
router.get('/expenses', auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ owner: req.user._id })
    res.send(expenses)
  } catch (e) {
    res.status(500).send({ error: e.message })
  }
})

// Get one of my expenses
router.get('/expenses/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, owner: req.user._id })
    if (!expense) {
      return res.status(404).send()
    }
    res.send(expense)
  } catch (e) {
    res.status(500).send({ error: e.message })
  }
})

// Update one of my expenses
router.patch('/expenses/:id', auth, async (req, res) => {
  const updates = Object.keys(req.body)
  const allowedUpdates = ['title', 'amount', 'category', 'notes', 'isPaid']
  const isValidOperation = updates.every((update) => allowedUpdates.includes(update))

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' })
  }

  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!expense) {
      return res.status(404).send()
    }
    res.send(expense)
  } catch (e) {
    res.status(400).send({ error: e.message })
  }
})

// Delete one of my expenses
router.delete('/expenses/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
    if (!expense) {
      return res.status(404).send()
    }
    res.send(expense)
  } catch (e) {
    res.status(500).send({ error: e.message })
  }
})

module.exports = router
