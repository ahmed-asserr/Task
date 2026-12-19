const jwt = require('jsonwebtoken')
const User = require('../models/user')

const SECRET = process.env.JWT_SECRET || 'expense-tracker-secret'

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization').replace('Bearer ', '')
    const decoded = jwt.verify(token, SECRET)
    const user = await User.findOne({ _id: decoded._id, tokens: token })

    if (!user) {
      throw new Error()
    }

    req.user = user
    req.token = token
    next()
  } catch (e) {
    res.status(401).send({ error: 'Please authenticate' })
  }
}

module.exports = auth
