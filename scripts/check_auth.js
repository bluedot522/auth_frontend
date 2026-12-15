function checkAuth(){
    if(!localStorage.getItem("isLoggedIn")){
        alert("You need to be logged in to access this page")
        window.location.href = "/auth_frontend/login.html"
    }
}

checkAuth()