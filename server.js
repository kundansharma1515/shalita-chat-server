const WebSocket = require('ws')

const wss = new WebSocket.Server({ port: process.env.PORT || 8080 })

const names = ['Mumbai','Delhi','Lagos','London','Dubai','Tokyo','Paris','NY','Berlin','Sydney']
const types = ['Wav','Beat','Chop','Prod','Loop','Bass','Trap','Drill']

function randomName() {
  const n = names[Math.floor(Math.random() * names.length)]
  const t = types[Math.floor(Math.random() * types.length)]
  const num = Math.floor(Math.random() * 99)
  return n + '_' + t + num
}

wss.on('connection', (ws) => {
  ws.username = randomName()
  
  ws.send(JSON.stringify({ type: 'welcome', name: ws.username }))
  
  wss.clients.forEach(c => {
    if (c.readyState === WebSocket.OPEN)
      c.send(JSON.stringify({ type: 'count', count: wss.clients.size }))
  })

  ws.on('message', (msg) => {
    wss.clients.forEach(c => {
      if (c.readyState === WebSocket.OPEN)
        c.send(msg.toString())
    })
  })

  ws.on('close', () => {
    wss.clients.forEach(c => {
      if (c.readyState === WebSocket.OPEN)
        c.send(JSON.stringify({ type: 'count', count: wss.clients.size }))
    })
  })
})

console.log('Shalita Chat Server Running')
