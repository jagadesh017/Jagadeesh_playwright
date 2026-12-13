const text = 'total price of the product is : $1499.00'

const price = Number(text.replace(/[^0-9.]/g, "")); // 1499 (number)
console.log(price)
