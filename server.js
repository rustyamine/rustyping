const express = require('express')

const app = express()
app.use( express.json() )


app.post('/webhook', (req,res) => {
  const event = req.headers['x-github-event']
  console.log('recieved event: ' + event)

  res.send('ok')
})

module.exports = app
