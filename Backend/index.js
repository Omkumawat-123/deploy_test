require ('dotenv').config()
const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/login', (req,res)=>{
    res.send("<h1> pls login for entred the system</h1>")
})

app.listen(process.env.PORT, () => {
  console.log(`Server is runnning`)
}) 