require('dotenv/config')
const client = require('./bot')
const app = require('./server')


client.login( process.env.DISCORD_TOKEN )

app.listen(3000, ()=> {
  console.log('server on port 3000')
})
