

// function lougout
function testOut(){
    const LogOutContainer = document.getElementById("LogOut");
      // Clear any existing log out content
      LogOutContainer.innerHTML = '';
    const LogOut = document.createElement("div");
    LogOut.className = "navbar navbar-expand-lg";
    LogOut.innerHTML = `
    <button id="btn-logout" onclick="logout()" class="btn btn-secondary" >log out</button><br>
    <!--<button class="btn btn-secondary">change password</button>-->
    `;
    LogOutContainer.appendChild(LogOut);
}

function logout (){
    window.close('administration.html', '_blank');
}