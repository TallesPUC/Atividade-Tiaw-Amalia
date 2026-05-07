function toggleExemplos(botao){
    botao.classList.toggle('aberto');

    // Garante que sempre pega o <ul class="exemplo-de-list"> correto
    const card = botao.closest('.cards');
    const lista = card ? card.querySelector('ul.exemplo-de-list') : null;
    if (lista) lista.classList.toggle('aberto');
}
