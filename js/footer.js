const footerContainer = document.getElementById("test");
const footer = document.createElement("div");
footer.className = "card";
footer.innerHTML = `
<footer id="footer">
<div class="footer-logo text-center"><img src="./images/logo.png" alt=""></div>
<!-- <div class="menu">
  <div class="Toggle">
    <ion-icon name="share-social"></ion-icon>
  </div>
  <li style="--i:0;--clr:#1877f2">
  <a href="#"><ion-icon name="logo-facebook"></ion-icon></a>
  </li>
</div> -->
<div class="socail-links text-center">
  <i class="fa-brands fa-twitter"></i>
  <i class="fa-brands fa-facebook-f"></i>
  <i class="fa-brands fa-instagram"></i>
  <i class="fa-brands fa-youtube"></i>
  <i class="fa-brands fa-pinterest-p"></i>
</div>
<div class="credite text-center">
</div>
<div class="copyright text-center">
  &copy; Copyright <strong><span>OUSS SAOU</span></strong>
</div>
</footer>
`;
footerContainer.appendChild(footer);