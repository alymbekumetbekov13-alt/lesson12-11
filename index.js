const api_url = "https://ghibliapi.vercel.app/films"

const moviesDiv = document.querySelector(`.movies`)
let films = null
let movieCards = null //22


fetch(api_url)
   .then(response => response.json())
   .then(data => {
    console.log(data);
   renderFilms(data)
   console.log(11);
   movieCards = document.querySelectorAll(".movie")
   // методы массивы forEach-callbackfn 
   movieCards.forEach( (div,index) => {
    div.onclick =() => { 
        console.log(data [index].id);
        localStorage.setItem("id", data[index].id)
        window.location.href = "/info.html"
        
    }
   })
   

   })


function renderFilms(movies = []) { 
    moviesDiv.innerHTML = ''
    for (const movie of movies) {
        moviesDiv.innerHTML +=`
        <div class="movie">
        <img src="${movie.image}" alt="">
        <h4>${movie.title}</h4>
        </div>
        
        `
    }
}
