const selecionarRaca = document.getElementById('select-raca');
const resultado = document.getElementById('resultado');
const cards = document.getElementById('cards');

function carregarRacas() {
    fetch('https://dog.ceo/api/breeds/list/all')
        .then(response => response.json())
        .then(dados => {
            const racas = Object.keys(dados.message);
            racas.forEach(raca => {
                const option = document.createElement('option');
                option.value = raca;
                option.textContent = raca;
                selecionarRaca.appendChild(option);
            });
        });
}

function carregarFotos(raca) {
    cards.innerHTML = '';
    resultado.textContent = 'Carregando...';

    fetch(`https://dog.ceo/api/breed/${raca}/images`)
        .then(response => response.json())
        .then(dados => {
            const fotos = dados.message.slice(0, 12);
            resultado.textContent = `${fotos.length} fotos encontradas`;

            fotos.forEach(url => {
                const img = document.createElement('img');
                img.src = url;
                img.alt = raca;
                cards.appendChild(img);
            });
        });
}

selecionarRaca.addEventListener('change', () => {
    const racaEscolhida = selecionarRaca.value;
    carregarFotos(racaEscolhida);
});

carregarRacas();