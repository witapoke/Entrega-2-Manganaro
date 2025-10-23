const express = require('express')
const handlebars = require('express-handlebars')
const http = require('http')
const { Server } = require('socket.io')
const viewsRouter = require('./src/router/viewsRouter.js')
const path = require('path')
const { readProducts } = require('./src/dao/productsManager.js')

const app = express()
const PORT = 3000

const server = http.createServer(app)

const io = new Server(server)

app.engine('handlebars', handlebars.engine())
app.set('view engine', 'handlebars')
app.set('views', 'src/views')

app.use(express.json())
app.use(express.static('public'))

app.use((req, res, next) => {
  req.io = io
  next()
})

io.on('connection', async (socket) => {
  console.log('cliente ', socket.id, ' conectado')

  try {
    const products = await readProducts()
    socket.emit('productsUpdate', products)
  } catch (error) {
    console.error('Error al emitir productos al cliente:', error)
  }

  socket.on('disconnect', () => {
    console.log('cliente ', socket.id, ' desconectado')
  })
})

app.use('/', viewsRouter)

server.listen(PORT, () => {
  console.log('Server listening to port ', PORT)
})
