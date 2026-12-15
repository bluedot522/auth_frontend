
addEventListener("DOMContentLoaded", async function(){
    const loginlink = document.querySelector("#loginLink")
    const signuplink = document.querySelector("#signUpLink")
    const playlistlink = document.querySelector("#playlistLink")
    const userID = localStorage.getItem("userID")

    if(!localStorage.getItem("isLoggedIn")){
        loginlink.href = "/auth_frontend/login.html"
        loginlink.textContent = "Login"
    }
    else{
        loginlink.href = "/auth_frontend/logout.html"
        loginlink.textContent = "Logout"
    }

    if(!localStorage.getItem("isLoggedIn")){
        signuplink.href = "/auth_frontend/signup.html"
        signuplink.textContent = "Signup"
    }
    else{
        signuplink.href = ""
        signuplink.textContent = ""
    }

    if(localStorage.getItem("isLoggedIn")){
        playlistlink.href = `/auth_frontend/playlist.html?id=${userID}`
        playlistlink.textContent = "Playlist"
    }
    getAllSongs()
})

async function deleteSong(songID){
    const songId = songID

    //get the song ID of the selected song
    const response = await fetch("https://auth-backend-3n8f.onrender.com/api/delete/" + songId,{
        method: "DELETE"
    })

    if(response.ok){
        alert("Deleted")
        getAllSongs()

    }

    else{
        alert("Cannot Delete")
    }
}

async function getAllSongs(){
    const response = await fetch("https://auth-backend-3n8f.onrender.com/api/songs")
    const songs = await response.json()

    let html = ""
    for(let song of songs){
        let songID = song._id
        html += `<li> ${song.title} - ${song.artist} - <a href="details.html?id=${songID}">Details</a>`
        if(localStorage.getItem("isLoggedIn")){
            html+= `<input type="button" value="Delete" onclick="deleteSong('${songID}')"> </li>`

        }
        else{
            html+= `</li>`
        }
    }

    document.querySelector("#list-of-songs").innerHTML = html
    
}
