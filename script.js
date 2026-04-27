const products=[
{name:"Iced Coffee",price:90,img:"icedcoffee.jpg"},
{name:"Caramel Latte",price:120,img:"caramel.jpg"},
{name:"Mocha",price:130,img:"mocha.jpg"},
{name:"Vanilla",price:140,img:"vanilla.jpg"},
{name:"Matcha",price:150,img:"matcha.jpg"}
];

let cart=[];
let orders=JSON.parse(localStorage.getItem("orders"))||[];
let isLoggedIn=false;

/* MENU */
function renderMenu(){
const menu=document.getElementById("menu");
menu.innerHTML="";

products.forEach((p,i)=>{
menu.innerHTML+=`
<div class="card">
<img src="${p.img}" onerror="this.src='https://via.placeholder.com/150'">
<h4>${p.name}</h4>
<p>₱${p.price}</p>
<button onclick="addCart(${i})">Add</button>
</div>
`;
});
}

/* CART */
function addCart(i){
let item=cart.find(x=>x.name===products[i].name);
if(item) item.qty++;
else cart.push({...products[i],qty:1});
renderCart();
}

function renderCart(){
const cartEl=document.getElementById("cart");
cartEl.innerHTML="";
let total=0;

cart.forEach((c,i)=>{
total+=c.price*c.qty;

cartEl.innerHTML+=`
<li>
${c.name} x${c.qty} - ₱${c.price*c.qty}
<button onclick="inc(${i})">+</button>
<button onclick="dec(${i})">-</button>
</li>
`;
});

document.getElementById("total").textContent=total;
}

function inc(i){cart[i].qty++;renderCart();}
function dec(i){cart[i].qty--;if(cart[i].qty<=0)cart.splice(i,1);renderCart();}
function clearCart(){cart=[];renderCart();}

/* CHECKOUT */
function checkout(){
if(cart.length===0){alert("Cart empty");return;}

orders.push({
id:"ORD-"+Date.now(),
time:new Date().toLocaleString(),
customer:{
name:custName.value,
phone:custPhone.value,
address:custAddress.value
},
items:structuredClone(cart),
total:cart.reduce((a,b)=>a+b.price*b.qty,0),
status:"Pending"
});

save();
alert("Order placed!");
clearCart();
}

/* SAVE */
function save(){
localStorage.setItem("orders",JSON.stringify(orders));
}

/* LOGIN */
function openLogin(){
document.getElementById("loginPage").style.display="flex";
}

function closeLogin(){
document.getElementById("loginPage").style.display="none";
}

function login(){
const u=document.getElementById("user").value;
const p=document.getElementById("pass").value;

if(u==="admin" && p==="admin123"){
isLoggedIn=true;
closeLogin();
openAdmin();
renderOrders();
}else{
alert("Wrong login");
}
}

/* ENTER KEY FIX (ROBUST) */
document.addEventListener("keydown",function(e){
if(e.key==="Enter"){
if(document.getElementById("loginPage").style.display==="flex"){
login();
}
}
});

/* ADMIN */
function openAdmin(){
document.getElementById("adminPanel").style.display="flex";
}

function closeAdmin(){
document.getElementById("adminPanel").style.display="none";
}

/* STATUS UPDATE */
function updateStatus(i,status){
orders[i].status=status;
save();
renderOrders();
}

/* DELETE ORDER FIX */
function deleteOrder(i){
orders.splice(i,1);
save();
renderOrders();
}

/* ORDERS */
function renderOrders(){
if(!isLoggedIn)return;

const list=document.getElementById("orders");
const search=document.getElementById("search").value.toLowerCase();
const filter=document.getElementById("filter").value;

list.innerHTML="";
let sales=0;

orders.forEach((o,i)=>{

if(
(o.customer.name.toLowerCase().includes(search)||
o.customer.phone.includes(search)) &&
(filter==="all"||o.status===filter)
){

if(o.status==="Paid"||o.status==="Delivered"){
sales+=o.total;
}

list.innerHTML+=`
<li>
<b>${o.id}</b><br>
${o.customer.name}<br>
₱${o.total}<br>
Status: ${o.status}<br><br>

<button onclick="updateStatus(${i},'Pending')">Pending</button>
<button onclick="updateStatus(${i},'Paid')">Paid</button>
<button onclick="updateStatus(${i},'Delivered')">Delivered</button>
<button onclick="updateStatus(${i},'Unpaid')">Unpaid</button>
<button onclick="deleteOrder(${i})" style="background:red;">Delete</button>

<hr>
</li>
`;
}
});

document.getElementById("stats").innerHTML=`
Orders: ${orders.length}<br>
Sales: ₱${sales}
`;
}

/* INIT */
renderMenu();
renderCart();