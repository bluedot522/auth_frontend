addEventListener("DOMContentLoaded", async function(){

   
    const urlparam = new URLSearchParams(window.location.search)
    const userID = urlparam.get('id')
    console.log(userID)
    
    getAllSongs(userID)
})


async function getAllSongs(userID){
    const response = await fetch("https://auth-backend-fixx.onrender.com/api/playlist/" + userID)
    const songs = await response.json()

    let html = ""
    for(let song of songs){
        let songID = song._id
        html += `<li> ${song.title} - ${song.artist} - <a href="/auth_frontend/details.html?id=${songID}">Details</a> </li>`
     
    }

    document.querySelector("#list-of-songs").innerHTML = html
    
}