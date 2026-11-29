// Filtro do portfólio e ano do rodapé
const botoes = document.querySelectorAll('.filtros button');
const itens = document.querySelectorAll('.item');
botoes.forEach(b => b.addEventListener('click', () => {
  botoes.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  itens.forEach(i => { i.hidden = b.dataset.f !== 'todos' && !i.classList.contains(b.dataset.f); });
}));
document.getElementById('ano').textContent = new Date().getFullYear();
