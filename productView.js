let id=localStorage.getItem("id")
let MainCnt =document.getElementById("MainCnt")

if(id){
    fetch(`https://fakestoreapi.com/products/${id}`).then((a)=>{
        return a.json()
    }).then((val)=>{
        let title=val.title
        let category=val.category
        let description=val.description
        let imageUrl =val.image
        let price=val.price

     MainCnt.innerHTML = `
  <div class="card">
    <div class="image">
      <img src="${imageUrl}" alt="${title}">
    </div>

    <div class="detail">
      <h2>${title}</h2>
      <p class="desc">${description}</p>
      <p class="price">₹ ${price}</p>
      <button>Add to Cart</button>
    </div>
  </div>
`
        console.log(val);
        

    }).catch((err)=>{
        console.error(err);
        
    })
}