const socket = io()
const form = document.getElementById('form')
const productsList = document.getElementById('productsList')
const inputNombre = document.getElementById('nombre')
const inputPrecio = document.getElementById('precio')
const inputEnOferta = document.getElementById('enOferta')

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  const newProduct = {
    nombre: inputNombre.value,
    precio: inputPrecio.value,
    enOferta: inputEnOferta.checked
  }

  try {
    const req = await fetch('/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newProduct)
    })

    if (req.ok) {
      console.log('Producto agregado exitosamente')
      form.reset()
    } else {
      console.error('Error al agregar el producto')
    }
  } catch (error) {
    console.error(error)
  }
})

productsList.addEventListener('click', async (e) => {
  if (e.target.tagName === 'BUTTON' && e.target.closest('.deleteForm')) {
    e.preventDefault()

    const form = e.target.closest('.deleteForm')
    const productId = form.getAttribute('productId')

    try {
      const req = await fetch(`/products/delete/${productId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      if (req.ok) {
        console.log('Producto eliminado exitosamente')
      } else {
        console.error('Error al eliminar el producto')
      }
    } catch (error) {
      console.error(error)
    }
  }
})

socket.on('productsUpdate', (updatedProducts) => {
  productsList.innerHTML = ''

  updatedProducts.forEach((product) => {
    const productItem = `
    <li style='margin: 10px;' >
        <strong>${product.nombre}</strong> 
        <p style='display: inline; margin-left: 10px'> $${product.precio} </p>
          ${
            product.enOferta
              ? '<strong style="color: green; margin-left: 10px;">EN OFERTA</strong>'
              : ''
          }
        <form style='display: inline;' class="deleteForm" productId="${
          product.id
        }">
          <button
            style='color: red; margin-left: 10px;'>
            Eliminar
          </button>
        </form>
      </li>`
    productsList.insertAdjacentHTML('beforeend', productItem)
  })
})
