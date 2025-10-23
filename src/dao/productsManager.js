const fs = require('fs/promises')
const path = require('path')
const PRODUCTS_FILE = path.join(__dirname, '..', 'utils', 'products.json')

const readProducts = async () => {
  const data = await fs.readFile(PRODUCTS_FILE, 'utf-8')
  return JSON.parse(data)
}

const writeProducts = async (productsArray) => {
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(productsArray, null, 2))
}

module.exports = { readProducts, writeProducts }
