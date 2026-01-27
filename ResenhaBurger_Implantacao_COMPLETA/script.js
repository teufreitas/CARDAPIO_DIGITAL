
let cart = [];
function addItem(name, price){
 cart.push({name,price});
 renderCart();
}
function renderCart(){
 let total=0;
 document.getElementById('cart-items').innerHTML='';
 cart.forEach(i=>{
  total+=i.price;
  document.getElementById('cart-items').innerHTML+=`<p>${i.name} - R$ ${i.price.toFixed(2)}</p>`;
 });
 document.getElementById('total').innerText = 'Total: R$ '+total.toFixed(2);
}
function checkout(){
 alert('Pedido enviado para WhatsApp!');
}
