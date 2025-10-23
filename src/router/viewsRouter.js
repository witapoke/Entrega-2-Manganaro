const express = require('express')
const uuid = require('uuid')
const { readProducts, writeProducts } = require('../dao/productsManager')

const viewsRouter = express.Router()

const nextId = (products) => {
  if (products.length === 0) return 1

  const numberIds = products.map((p) => {
    const idValue = typeof p.id === 'string' ? parseInt(p.id) : p.id
    if (isNaN(idValue)) {
      return 0
    } else {
      return idValue
    }
  })

  const maxId = numberIds.reduce((acc, curr) => (curr > acc ? curr : acc), 0)

  return maxId + 1
}

viewsRouter.get('/', async (req, res) => {
  const products = await readProducts()
  res.render('realtimeProducts', { products })
})

viewsRouter.post('/products', async (req, res) => {
  const products = await readProducts()
  const { nombre, precio, enOferta } = req.body

  const newProduct = {
    id: nextId(products),
    nombre,
    precio: parseFloat(precio),
    enOferta: Boolean(enOferta)
  }

  products.push(newProduct)

  await writeProducts(products)

  req.io.emit('productsUpdate', products)
  res.status(201).json({ message: 'Producto agregado', product: newProduct })
})

viewsRouter.delete('/products/delete/:id', async (req, res) => {
  let products = await readProducts()
  const productId = parseInt(req.params.id)

  products = products.filter((p) => {
    return p.id !== productId
  })

  await writeProducts(products)

  req.io.emit('productsUpdate', products)

  res.status(200).json({
    message: 'Producto eliminado satisfactoriamente',
    products: products
  })
})

module.exports = viewsRouter
