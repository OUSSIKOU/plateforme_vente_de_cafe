


let NB;
let products = JSON.parse(localStorage.getItem("ListPrd")) || [];
if(products.length > 0){
for (let index = 1; index <= products.length; index++) {

  NB = index;
  
}}else{
  NB = 0;
}
const navbarContainer = document.getElementById("navbar");
const navbar = document.createElement("nav");
navbar.className = "navbar navbar-expand-lg";
navbar.innerHTML = `
<nav class="navbar navbar-expand-lg" id="navbar">
<div class="container-fluid">
  <a class="navbar-brand" href="#" id="logo"><img src="./images/logo.png" alt=""></a>
  <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span><i class="fa-solid fa-bars" style="color: white; font-size: 23px;"></i></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarSupportedContent">
    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
      <li class="nav-item">
        <a class="nav-link active" aria-current="page" href="index.html">Home</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="About.html">About</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="Menu.html">Menu</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="Product.html">Product</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="Gallary.html">Gallary</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="Contact.html">Contact</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="Blogs.html">Blogs</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="Basket.html">Cart<button class="notification">${NB}</button></a>
      </li>
      <li>
       <img class="imgUser" onclick="showModal()" src="./images/5.png" alt="">
      </li> 
    </ul>
  </div>
</div>
</nav> 
<div class="modal fade" id="myModal3" tabindex="-1" role="dialog" aria-labelledby="myModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">

      <!-- Modal Body -->
      <div class="modal-body">
      <div class="col-md-7">
      <div class="heading6">Sign <span>in</span></div>
      <input class="form-control" type="text" id="Username" placeholder="Username" ><br>
      <input class="form-control" type="password" id="Password" placeholder="Password"><br>
      <button onclick="Verifier()" id="contact-btn">login</button>
      <button id="contact-btn" onclick="userAccount()">Create Account</button>
     </div>
      <button  id="closeButton" class="btn btn-secondary" onclick="Close()">close</button>
      </div>
    </div>
  </div>
</div>
<div class="modal fade" id="myModal4" tabindex="-1" role="dialog" aria-labelledby="myModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">

      <!-- Modal Body -->
      <div class="modal-body">
      <div class="col-md-7">
      <form action="/action_page.php">
      <div class="heading6">Sign <span>up</span></div>
      <input class="form-control" type="email" id="email" placeholder="E-mail" required><br>
      <input class="form-control" type="text" id="firstName" placeholder="First Name" required><br>
      <input class="form-control" type="text" id="lastName" placeholder="Last Name" required><br>
      <input class="form-control" type="password" id="Password" placeholder="Password" required><br>
      <input class="form-control" type="password" id="Password" placeholder="Confirmation Password" required><br>
     </div>
     <input type="submit"  id="contact-btn" class="btn btn-secondary" onclick="Sign_up()"></button>
      <button id="contact-btn"  class="btn btn-secondary" onclick="Close()">Cancel</button>
      </form>
      </div>
    </div>
  </div>
</div>
`;
navbarContainer.appendChild(navbar);
// i remove the option of search 
// <form class="d-flex">
//   <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
//   <button class="btn btn-outline-success" type="submit">Search</button>
// </form>
// create account or authentification sign in
function showModal(){
  $('#myModal3').modal('show')
}
function Close(){
  // close the modal when the button is clicked
  $('#myModal3').modal('hide')
  $('#myModal').modal('hide')
  $('#myModal2').modal('hide')
  $('#myModal4').modal('hide')
 }
 // sign in
 function Verifier(){
   let username = document.getElementById('Username').value
   let password = document.getElementById('Password').value
//  alert(`test ${username} ${password}`)
 if(username ==='admin' && password === '123'){
  window.open('administration.html', '_blank');
}else{
  alert(`acces refuser`)
}
}
// create account for user
function userAccount(){
  $('#myModal4').modal('show')
}
function Sign_up(){
alert('account created with success')
}
// BUTTON cancel isn't work yet