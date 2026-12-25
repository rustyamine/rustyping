const express = require('express')
const crypto = require('crypto')

const app = express()
app.use( express.json({ verify:(req,res,buf)=> { req.raw = buf } }) )


app.post('/webhook', (req,res) => {
  const sig = req.headers['x-hub-signature-256'] || ''
  const hash = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET).update(req.raw || '').digest('hex')
  const temp = 'sha256=' + hash

  if(sig.length != temp.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(temp))){
    console.log('bad signature')
    return res.status(401).send('nope')
  }

  const event = req.headers['x-github-event']
  console.log('recieved event: ' + event)
  res.send('ok')
})

module.exports = app
