const countNode=document.querySelector('#cartCount');
const cartDialog=document.querySelector('#cartDialog');
const cartItems=document.querySelector('#cartItems');
const totalNode=document.querySelector('#cartTotal');
const toast=document.querySelector('#toast');
const cart=[];
let toastTimer;
function renderCart(){
  countNode.textContent=cart.reduce((sum,item)=>sum+item.quantity,0);
  if(!cart.length){cartItems.innerHTML='<p class="empty-cart">Ton panier est encore vide.</p>';totalNode.textContent='0 €';return;}
  cartItems.innerHTML=cart.map((item,index)=>`<div class="cart-line"><span>${item.name} × ${item.quantity}</span><span>${item.price*item.quantity} € <button type="button" data-remove="${index}">Retirer</button></span></div>`).join('');
  totalNode.textContent=`${cart.reduce((sum,item)=>sum+item.price*item.quantity,0)} €`;
}
document.querySelectorAll('.add-button').forEach(button=>button.addEventListener('click',()=>{
  const name=button.dataset.name,price=Number(button.dataset.price);
  const existing=cart.find(item=>item.name===name);
  if(existing)existing.quantity++;else cart.push({name,price,quantity:1});
  renderCart();toast.textContent=`${name} ajouté au panier`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2000);
}));
document.querySelector('#openCart').addEventListener('click',()=>cartDialog.showModal());
document.querySelector('#closeCart').addEventListener('click',()=>cartDialog.close());
cartItems.addEventListener('click',event=>{const index=event.target.dataset.remove;if(index===undefined)return;cart.splice(Number(index),1);renderCart();});
cartDialog.addEventListener('click',event=>{if(event.target===cartDialog)cartDialog.close();});
document.querySelector('#checkout').addEventListener('click',()=>{toast.textContent=cart.length?'Le paiement sera bientôt disponible.':'Ton panier est vide pour le moment.';toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);});
document.querySelectorAll('.member-card').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#memberMessage').textContent=`La sélection ${button.dataset.member} arrive bientôt !`;document.querySelectorAll('.member-card').forEach(card=>card.classList.remove('selected'));button.classList.add('selected');}));
renderCart();
