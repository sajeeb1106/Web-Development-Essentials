var product ={
    name: "Laptop",
    price: 1500,
    quantity: 4,
    discount: 10,
}

console.log("Product Name: " + product.name);

var totalPrice = product.price * product.quantity;
console.log("Total Price: " + totalPrice);

var discount= totalPrice * product.discount / 100;
console.log("Discount: " + discount);

var finalPrice = totalPrice - discount;
console.log("Final Price: " + finalPrice);

if (finalPrice > 1000) 
{
    console.log("Premium Product.");
}
else
{
    console.log("Standard Product.");
}
document.write("Product Name: " + product.name + "<br>");
document.write("Total Price: " + totalPrice + "<br>");
document.write("Discount: " + discount + "<br>");
document.write("Final Price: " + finalPrice + "<br>");
if (finalPrice > 1000) 
{
    document.write("Premium Product.<br>");
}
else
{
    document.write("Standard Product.<br>");
}