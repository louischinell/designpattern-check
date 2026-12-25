const shoppingCart = {
    items: [],
    totalPrice: 0
}


function addItem(name, qty, unitPrice) {
    const item = {name: name, quantity: qty, unitPrice: unitPrice}
    shoppingCart.items.push(item)

    shoppingCart.totalPrice = shoppingCart.totalPrice + unitPrice*qty
}

function viewCart() {
    return {
        items: shoppingCart.items,
        total: shoppingCart.totalPrice
    }
}

function removeItem(name) {
   const item = shoppingCart.items.find((item) => item.name === name)

   if (!item) return 'Error. Item not found.'
   shoppingCart.items = shoppingCart.items.filter((item) => item.name !== name)
    shoppingCart.totalPrice = shoppingCart.totalPrice - item.quantity * item.unitPrice
    return 'Item successfully removed.'
}

function clearCartItems () {
    shoppingCart.items = []
    shoppingCart.totalPrice = 0
}