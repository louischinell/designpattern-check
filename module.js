function shoppingCart() {

    let items = []
    let totalPrice = 0

    
function addItem(name, qty, unitPrice) {
    const item = {name: name, quantity: qty, unitPrice: unitPrice}
    items.push(item)

    totalPrice = totalPrice + unitPrice*qty
}

function viewCart() {
    return {
        items: items,
        total: totalPrice
    }
}

function removeItem(name) {
   const item = items.find((item) => item.name === name)

   if (!item) return 'Error. Item not found.'
   items = items.filter((item) => item.name !== name)
    totalPrice = totalPrice - item.quantity * item.unitPrice
    return 'Item successfully removed.'
}

function clearCartItems () {
    items = []
    totalPrice = 0
}

return {
    addItem, viewCart, removeItem, clearCartItems
}
}

const cart = shoppingCart()