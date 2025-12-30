let CartCnt=document.getElementById("CarCnt")

let CartItem= JSON.parse(localStorage.getItem("cart")) || []

let TotalAmt =document.getElementById("TotalAmt")
console.log(CartItem);



if(CartItem.length ==0){
CartCnt=innerHTML=`

<h1>Cart is empty</h1>
`
}
else{
    let input=""
    CartItem.map((val)=>{
   let title=val.title
   let image=val.image
   let price=val.price
   console.log(title);

input+=`
<div class="CartData">

<div><img height=200px width=150px src=${image}></div>
<div class="desc"><p>${title}</p></div>
<div class="Price"><p>${price}</p></div>


</div>

`
})

CartCnt.innerHTML=input
}

