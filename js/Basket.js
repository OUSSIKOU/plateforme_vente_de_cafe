  // Retrieve cart items from local storage and display them in the cart
  let list_products = JSON.parse(localStorage.getItem("ListPrd")) || [];
  const cartContainer = document.getElementById("productsList");
  list_products.forEach(item => {
    const card = document.createElement("div");
    card.className = "col-md-3 py-3 py-md-0";
    card.innerHTML = `
      <div class="card">
      <img src="${item.image}" alt="">
      <div class="card-body">
        <h3>${item.name}</h3>
        <p>$${item.price} <span><button type="button" id="delete" class="btn btn-secondary" onclick="removeProductById('${item.id}','${item.name}')" >delete</button></span></p>
      </div>
      </div>
    `;

    cartContainer.appendChild(card);
  });
     
  function removeProductById(productId , productName) {
    // Load the products from local storage
    const products = JSON.parse(localStorage.getItem("products")) || [];

    // Find the index of the product with the given ID
    const index = products.findIndex(product => product.id === productId , product.name === productName );

    // If the product is found, remove it from the array
    if (index !== -1) {
      products.splice(index, 1);
      location.reload()
      // Update the list of products in local storage
      localStorage.setItem("listPR", JSON.stringify(products));
      alert(`Product with name ${productName} has been removed.`);
    } else {
      alert(`Product with name ${productName} not found.`);
    }
  }
