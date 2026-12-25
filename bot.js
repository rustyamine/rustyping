const {Client, GatewayIntentBits, Events} = require('discord.js')


const client = new Client({ intents:[GatewayIntentBits.Guilds] })

client.once(Events.ClientReady, async ()=> {
  console.log('logged in as ' + client.user.tag)

  const chan = await client.channels.fetch(process.env.CHANNEL_ID)
   chan.send('rustyping is onlien')
})


module.exports = client
