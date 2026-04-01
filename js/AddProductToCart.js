//products
let prod1 =
{id : '1', name : 'Arabic Coffee', price: '$120' , image : './images/arabica coffee.png'};
let prod2 =
{id : '2', name : 'Cappuccino Coffee', price: '$250' , image : './images/Cappuccino coffee.png'};
let prod3 =
{id : '3', name : 'Black Coffee', price: '$130' , image : './images/Black Coffee.png'};
let prod4 =
{id : '4', name : 'Decaf Coffee', price: '$120' , image : './images/Decaf caffee.png'};
// Initialize the ListProducts array from local storage or create an empty array if it doesn't exist
var ListPrd = JSON.parse(localStorage.getItem("ListPrd")) || [];
console.log('bhadjvc.asvfef',ListPrd);
function addToCart (product){
    console.log("start proccses");
    console.log('prodddd',product);
    if (!ListPrd.find(item => item.id === product.id)) {
        ListPrd.push(product);
     // Store the updated list in local storage
     localStorage.setItem("ListPrd", JSON.stringify(ListPrd));
     $('#myModal').modal('show')
     setTimeout(function() {
       location.reload();
     }, 5000);
   } else{
    // MODAL indicate that is prod is already exist
    alert(`Product already exist in Cart Products`);
    
   }



}