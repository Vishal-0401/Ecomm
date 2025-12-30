        let Cnt=document.getElementById("Cnt")
        let productData = []
       
      async function getData(url)  {
        let data = await fetch(url);
  
        try {
        if(data.status==200){
          let jsonData = await data.json();
                productData = jsonData
            console.log(jsonData);


  // let input=""
  // jsonData.map((val)=>{
  //   input=input+`
  //   <div id=card onclick="goToProductPage(${val.id})">
  //   <img src=${val.image} alt=>
  //   <h2>Price: ₹ ${val.price}</h2>
  //   <p>${val.title}</p>

  //   <button onclick="storeInCart(${val.id})">Add to Cart</button>
  //   </div>

  //   `
  // })
  // Cnt.innerHTML=input
DisplayData(jsonData)

  }
 

}
 catch (error) {
    console.error(error);
    
}


};

getData("https://fakestoreapi.com/products")
// getData("https://dummyjson.com/products")

function DisplayData(jsonData){
let input=""
  jsonData.map((val)=>{
    input=input+`
    <div id=card onclick="goToProductPage(${val.id})">
    <img src=${val.image} alt=>
    <h2>Price: ₹ ${val.price}</h2>
    <p>${val.title}</p>

    <button onclick="storeInCart(${val.id})">Add to Cart</button>
    </div>

    `
  })
  Cnt.innerHTML=input
}


function storeInCart(id){

  event.stopPropagation()

    console.log(id);
let singleProductData=productData.find((val)=>{ return val.id == id
})
console.log(singleProductData)

let cart =JSON.parse(localStorage.getItem("cart")) || []



// check if product is there 
let macthingProduct= cart.find((val)=>{ return val.id ==
  singleProductData.id})
  if (macthingProduct){
    alert("Product is already in to cart")
  }
else{
cart.push(singleProductData)
alert("Product is added to cart")
localStorage.setItem("cart",JSON.stringify(cart))
}


}

function goToProductPage(id){
console.log(id)
localStorage.setItem("id",id)
window.location.href="productView.html"

}



// Search bar Logic Basic

let Search=document.getElementById("search")
Search.addEventListener("input",(e)=>{
  console.log(e.target.value);


  let result = productData.filter((val)=>{
    return val.title.toUpperCase().includes(e.target.value.toUpperCase())
  })




   DisplayData(result)
})











