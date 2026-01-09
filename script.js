const API_KEY = "fb65247466904594ea8faeb6b9ade129"; // SUA CHAVE
const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

const modal = document.getElementById("modal");
const trailer = document.getElementById("trailer");

async function loadMovies(url, containerId, type = "movie") {
    const res = await fetch(url);
    const data = await res.json();
    const container = document.getElementById(containerId);

    data.results.forEach(item => {
        if (!item.poster_path) return;

        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
      <img src="${IMG + item.poster_path}" loading="lazy">
      <h3>${item.title || item.name}</h3>
    `;
        card.onclick = () => openTrailer(item.id, type);
        container.appendChild(card);
    });
}

async function openTrailer(id, type) {
    const res = await fetch(`${BASE}/${type}/${id}/videos?api_key=${API_KEY}&language=pt-PT`);
    const data = await res.json();
    const v = data.results.find(video => video.site === "YouTube");
    if (v) {
        trailer.src = `https://www.youtube.com/embed/${v.key}?autoplay=1`;
        modal.style.display = "flex";
    }
}

function closeModal() {
    modal.style.display = "none";
    trailer.src = ""; // PARA O VÍDEO
}


// Carregar todas as categorias
loadMovies(`${BASE}/movie/popular?api_key=${API_KEY}&language=pt-PT`, "popular");
loadMovies(`${BASE}/movie/now_playing?api_key=${API_KEY}&language=pt-PT`, "now_playing");
loadMovies(`${BASE}/movie/top_rated?api_key=${API_KEY}&language=pt-PT`, "top_rated");
loadMovies(`${BASE}/tv/popular?api_key=${API_KEY}&language=pt-PT`, "tv_popular", "tv");
