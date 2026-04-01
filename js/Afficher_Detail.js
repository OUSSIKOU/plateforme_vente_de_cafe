let product1 = {id : '1', define: 'Arabic coffee, also known as Arabic coffee or Arabian coffee, is a traditional coffee preparation method and style of coffee that originates from the Arabian Peninsula. It is known for its unique and intricate preparation process, strong flavors, and cultural significance in many Middle Eastern and North African countries.', name : 'Arabic Coffee', price: '$120' , image : './images/arabica coffee.png'};
let product3 ={id : '3', define:`Black coffee is one of the simplest and most straightforward coffee preparations. It's often considered the "purest" form of coffee because it consists of only coffee and water, without any additional ingredients.`, name : 'Black Coffee', price: '$130' , image : './images/Black Coffee.png'};
let product4 ={id : '4', define: `Decaf coffee, short for decaffeinated coffee, is a popular beverage that offers the familiar taste and aroma of regular coffee without the stimulating effects of caffeine. It is an excellent choice for those who want to enjoy the flavor of coffee but are sensitive to caffeine or prefer to limit their caffeine intake.`, name : 'Decaf Coffee', price: '$120' , image : './images/Decaf caffee.png'};
let product2 ={id : '2', define:`Cappuccino coffee is a popular and classic espresso-based coffee drink that originated in Italy. It is renowned for its rich and luxurious flavor, creamy texture, and distinctive presentation.`, name : 'Cappuccino Coffee', price: '$250' , image : './images/Cappuccino coffee.png'};
function Detail(produit) {
  const cartContainer = document.getElementById("myModal2");
  // Clear any existing modal content
  cartContainer.innerHTML = '';
  const modal = document.createElement("div");
  modal.className = "";
  modal.innerHTML = `
  <div class="modal-dialog">
  <div class="modal-content">
    <div class="modal-header">
      <h4 class="modal-title">Description</h4>
    </div>
    <div class="modal-body">

    <div id="${produit.id}" class="col-md-3 py-3 py-md-0">
    <div class="card">
      <img src="${produit.image}" alt="">
      <div class="card-body">
      </div>
      </div>
  </div>
  <p>${produit.define}</>
    <button type="reset" id="close" class="btn btn-secondary" onclick="Close()">close</button><button id="addButtonCart" class="btn btn-secondary" onclick="addToCart(prod${produit.id})">add to cart</button>
    </div>
  </div>
</div>
  `;

  cartContainer.appendChild(modal);
  $('#myModal2').modal('show')
}