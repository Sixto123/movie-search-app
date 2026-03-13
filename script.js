// ==============================
// BASE DE DATOS DE PELÍCULAS
// ==============================

// Creamos un array con objetos.
// Cada objeto representa una película.
let movies = [

    {
    title: "Spider-Man",
    year: "2002",
    poster: "image/spiderman.jpg",
    plot: "Peter Parker obtiene poderes de araña y decide usar sus habilidades para proteger Nueva York."
    },
    
    {
    title: "Spider-Man 2",
    year: "2004",
    poster: "image/spiderman-2.jpg",
    plot: "Peter Parker lucha por equilibrar su vida personal mientras enfrenta al Doctor Octopus."
    },
    
    {
    title: "Spider-Man 3",
    year: "2007",
    poster: "image/spiderman-3.jpg",
    plot: "Peter enfrenta a nuevos enemigos y también a su lado oscuro cuando aparece el simbionte."
    },
    
    {
    title: "Avengers: Endgame",
    year: "2019",
    poster: "image/avengers-end-game.jpg",
    plot: "Los Vengadores restantes intentan revertir el chasquido de Thanos y salvar el universo."
    },
    
    {
    title: "Iron Man",
    year: "2008",
    poster: "image/iron-man.jpg",
    plot: "Tony Stark crea una armadura avanzada y se convierte en el superhéroe Iron Man."
    },
    
    {
    title: "Capitan America: The First Avenger",
    year: "2011",
    poster: "image/capitan-america.jpg",
    plot: "Steve Rogers se convierte en el Capitán América para luchar contra HYDRA durante la Segunda Guerra Mundial."
    },
    
    {
    title: "Thor",
    year: "2011",
    poster: "image/thor.jpg",
    plot: "El poderoso Thor es desterrado a la Tierra y aprende el verdadero significado de ser un héroe."
    },
    
    {
    title: "Shrek",
    year: "2001",
    poster: "image/shrek.jpg",
    plot: "Un ogro gruñón se embarca en una aventura para rescatar a una princesa junto a un burro parlante."
    },
    
    {
    title: "Toy Story",
    year: "1995",
    poster: "image/toy-story-1.jpg",
    plot: "Los juguetes de Andy cobran vida cuando nadie los ve, liderados por Woody y Buzz Lightyear."
    },
    
    {
    title: "Toy Story 3",
    year: "2010",
    poster: "image/toy-story-3.jpg",
    plot: "Los juguetes enfrentan un nuevo capítulo cuando Andy se prepara para ir a la universidad."
    }
    
    ]
    
    
    
    // ==============================
    // FUNCIÓN DE BÚSQUEDA
    // ==============================
    
    function searchMovie(){
    
    // Obtener lo que escribió el usuario
    let input = document.getElementById("movieInput").value.toLowerCase()
    
    // Obtener el contenedor donde mostraremos el resultado
    let result = document.getElementById("movieResult")

    if(input === ""){
        result.innerHTML = "<p>Escribe el nombre de una película</p>"
        return
    }
    
    // Buscar la película dentro del array
    let movie = movies.find(m => m.title.toLowerCase().includes(input))
    
    // Si se encuentra la película
    if(movie){
    
    result.innerHTML = `
    <h2>${movie.title}</h2>
    <p>Año: ${movie.year}</p>
    <img src="${movie.poster}" alt="${movie.title}">
    <p>${movie.plot}</p>
    `
    
    }
    
    // Si no se encuentra
    else{
    
    result.innerHTML = "<p>Película no encontrada</p>"
    
    }
    
}

document.getElementById("movieInput").addEventListener("keypress", function(e){

    if(e.key === "Enter"){
    searchMovie()
    }
    
})