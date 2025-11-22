const goBackBtn = document.querySelector(".goBack")
const id = localStorage.getItem("id")
const api_url = "https://ghibliapi.vercel.app/films/"
const h1Title =document.querySelector(".title")
const imgPoster = document.querySelector(".poster")
const desc = document.querySelector(".desc")
const director = document.querySelector(".director")
const banner = document.querySelector(".banner")

goBackBtn.onclick = () => {
  window.history.back()
}
if (id) {
    fetch(api_url + id)
    .then(response => response.json())
    .then(film => {
        console.log(film);
        h1Title.innerText = film.title.toUpperCase() +" "+ film.release_data
        h1Title.innerText = film.title.toUpperCase()
        imgPoster.src = film.image
        imgPoster.style.borderRadius = "20px"
        desc.innerText = film.description
        director.innerText = "Director: " + film.director
        banner.style.backgroundImage = `url(${film.movie_banner })` 
        
    })
}