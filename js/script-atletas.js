const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.menu-overlay');

function toggleMenu() {
  menuToggle.classList.toggle('active');
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
}

menuToggle.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

function sideScroll(direction) {
  const track = document.getElementById('track');
  const scrollAmount = 320; // Tamanho do card + gap
  
  if (direction === 'prev') {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}




const jogadores = [
    // GOLEIROS (2)
    { nome: "Bento", posicao: "Goleiro", foto: "img/bento.jfif", categoria: "goleiro" },
    { nome: "Alisson", posicao: "Goleiro", foto: "img/alisson.jfif", categoria: "goleiro" },
    { nome: "Alisson", posicao: "Goleiro", foto: "img/alisson.jfif", categoria: "goleiro" },

    // ZAGUEIROS (4)
    { nome: "Léo Pereira", posicao: "Zagueiro", foto: "img/leop.jfif", categoria: "zagueiro" },
    { nome: "Léo Ortiz", posicao: "Zagueiro", foto: "img/leoo.jfif", categoria: "zagueiro" },
    { nome: "Léo", posicao: "Zagueiro", foto: "img/leo-squadra.png", categoria: "zagueiro" },
    { nome: "Danilo", posicao: "Zagueiro", foto: "img/danilo.jfif", categoria: "zagueiro" },
    // ... adicione mais 3 zagueiros aqui

    // MEIO CAMPOS (6)
    { nome: "Neymar Junior", posicao: "Meio Campo", foto: "img/neymar.jfif", categoria: "meio" },
    { nome: "Tavinho", posicao: "Meio Campo", foto: "img/tavinho.png", categoria: "meio" },
    { nome: "Gui Morais", posicao: "Meio Campo", foto: "img/guimorais.png", categoria: "meio" },
    { nome: "Érick Pulgar", posicao: "Meio Campo", foto: "img/pulgar.webp", categoria: "meio" },
    { nome: "Renan Messi", posicao: "Meio Campo", foto: "img/renanmessi.jpeg", categoria: "meio" },
    { nome: "Arrascaeta", posicao: "Meio Campo", foto: "img/arrascaeta.webp", categoria: "meio" },
    // ... adicione mais 5 meio-campos aqui

    // ATACANTES (4)
    { nome: "Gabigol", posicao: "Atacante", foto: "img/gabigol.webp", categoria: "atacante" },
    { nome: "Pedro", posicao: "Atacante", foto: "img/pedrofla.webp", categoria: "atacante" },
    { nome: "Kaio Jorge", posicao: "Atacante", foto: "img/kaioj.jfif", categoria: "atacante" },
    { nome: "Canazza", posicao: "Atacante", foto: "img/canazza.png", categoria: "atacante" },
    // ... adicione mais 3 atacantes aqui
];

const container = document.getElementById('container-elenco');

function carregarjogadores() {
    if (!container) return;

    // Criamos as seções para cada posição para ficar organizado
    const categorias = ["goleiro", "zagueiro", "meio", "atacante"];
    
    categorias.forEach(cat => {
        // Filtra os jogadores daquela categoria específica
        const filtrados = jogadores.filter(j => j.categoria === cat);
        
        // Cria um título para a seção (Ex: GOLEIROS)
        const tituloSetor = `<h2 class="titulo-setor">${cat.toUpperCase()}S</h2>`;
        container.innerHTML += tituloSetor;

        // Cria uma div para segurar apenas os jogadores daquela linha
        let linhaHTML = '<div class="linha-jogadores">';
        
        filtrados.forEach(jogador => {
            linhaHTML += `
                <div class="card-atleta">
                    <img src="${jogador.foto}" alt="${jogador.nome}">
                    <div id="texto-card">
                        <h4>${jogador.nome}</h4>
                        <p>${jogador.posicao}</p>
                    </div>
                    <button class="botao-moderno">Ver Detalhes</button>
                </div>
            `;
        });

        linhaHTML += '</div>'; // Fecha a linha
        container.innerHTML += linhaHTML;
    });
}

carregarjogadores();