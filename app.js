const express = require('express')
const app = express()
require("dotenv").config()

const port = process.env.PORT

const connectDB=require("./config/db")
const router = require("./routes/index")

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.use("/api",router)


connectDB()


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
