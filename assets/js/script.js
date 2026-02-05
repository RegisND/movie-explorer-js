// SUBSTITUA PELA SUA CHAVE API AQUI
const API_KEY = 'df46169c7588935f81dcd6e65dfdfcf8'; 

const API_URL = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&language=pt-BR&page=1`;
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=pt-BR&query="`;

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// Carrega os filmes iniciais
getMovies(API_URL);

async function getMovies(url) {
    const res = await fetch(url);
    const data = await res.json();

    // Passa apenas a lista de resultados para a função
    showMovies(data.results);
}

function showMovies(movies) {
    main.innerHTML = ''; // Limpa a tela antes de mostrar

    movies.forEach((movie) => {
        // Desestruturação para pegar só o que queremos
        const { title, poster_path, vote_average, overview } = movie;

        // Se não tiver imagem, não mostra (opcional)
        if(!poster_path) return;

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');

        movieEl.innerHTML = `
            <img src="${IMG_PATH + poster_path}" alt="${title}">
            <div class="movie-info">
                <h3>${title}</h3>
                <span class="${getClassByRate(vote_average)}">${vote_average.toFixed(1)}</span>
            </div>
            <div class="overview">
                <h3>Sinopse</h3>
                <div class="overview-text">
                    ${overview || "Sinopse indisponível."}
                </div>
            </div>
        `;

        main.appendChild(movieEl);
    });
}

// Função utilitária para colorir a nota
function getClassByRate(vote) {
    if (vote >= 8) {
        return 'green';
    } else if (vote >= 5) {
        return 'orange';
    } else {
        return 'red';
    }
}

// Evento de busca
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const searchTerm = search.value;

    if (searchTerm && searchTerm !== '') {
        getMovies(SEARCH_API + searchTerm);
        search.value = ''; // Limpa o campo
    } else {
        window.location.reload();
    }
});