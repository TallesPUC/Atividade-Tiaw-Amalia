function abrirExemplos(botao){
    botao.classList.add('aberto');

    const card = botao.closest('.cards');
    const lista = card ? card.querySelector('ul.exemplo-de-list') : null;

    if (lista){
        lista.classList.add('aberto');
    }
}

function fecharExemplos(botao){
    botao.classList.remove('aberto');

    const card = botao.closest('.cards');
    const lista = card ? card.querySelector('ul.exemplo-de-list') : null;

    if (lista){
        lista.classList.remove('aberto');
    }
}

document.querySelectorAll('.area-exemplos').forEach(area =>{

    const botao = area.querySelector('.cards-button');
    const lista = area.querySelector('.exemplo-de-list')

    botao.addEventListener('mouseenter', () => {
        botao.classList.add('aberto');
        lista.classList.add('aberto');
    });

    area.addEventListener('mouseleave', () => {
        botao.classList.remove('aberto');
        lista.classList.remove('aberto');
    })
})

const track = document.querySelector(".track");

track.addEventListener("animationiteration", () =>{
        document.querySelectorAll('.cards-button.aberto').forEach(botao =>{
            botao.classList.remove('aberto');
        })
        document.querySelectorAll('.exemplo-de-list.aberto').forEach(lista =>{
            lista.classList.remove('aberto');
        })
    })

const cards = document.querySelectorAll('.cards');

const observar = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        const card = entry.target;
        const lista = card.querySelector('.exemplo-de-list');

        if(entry.isIntersecting){

            lista.classList.add('aberto');

        } else {
            lista.classList.remove('aberto');
        }
    });
    } ,{
     threshold: 0.9
});

 cards.forEach(card => {
    observar.observe(card);
 });

