require('./db/mongoose')
const express = require('express')
const userRouter = require('./routers/user')
const expenseRouter = require('./routers/expense')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(userRouter)
app.use(expenseRouter)

if (require.main === module) {
  app.listen(port, () => {
    console.log('Server is up on port ' + port)
  })
}

module.exports = app
