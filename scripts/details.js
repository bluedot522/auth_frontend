addEventListener("DOMContentLoaded", async function(){
    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')
    console.log(songID)
    const response = await fetch("https://auth-backend-fixx.onrender.com/api/songs/" + songID)
    const song = await response.json()
    console.log(song)

    let heading = ""
    heading += `${song.title}`
    document.querySelector("h1").innerHTML = heading

 let html = ""
    html += `
        <h3>Artist: ${song.artist} </h3>
        <p>Popularity: ${song.popularity} <p>
        <p>Release Date: ${song.releaseDate.substring(0,10)} <p>
        <p>Genre: ${song.genre} </p>
        
    `
    if(localStorage.getItem("isLoggedIn")){
        html+= `<a href="/auth_frontend/edit.html?id=${songID}">Edit Song </a>`
        

    }


    document.querySelector("div").innerHTML = html



})

async function addSongToPlaylist() {
    const urlparam = new URLSearchParams(window.location.search)
    
    const songID = urlparam.get('id')
    console.log(songID)
    const userID = localStorage.getItem("userID")
    const response = await fetch("https://auth-backend-fixx.onrender.com/api/playlist",{
        method: "PUT",
        headers:{
            "Content-Type" : "application/json"
        },
        body: JSON.stringify({
            "userID" : userID,
            "songID" : songID
        })
    })

    if(response.ok){
        alert("Added to Playlist")
    }
    else{
        alert("Could not add")
    }
    
}