// 1. Cartões de filosofia com explicação guardada dentro
const cards = document.querySelectorAll('[data-card]');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    const toggleText = card.querySelector('.card-toggle-text');
    if (card.classList.contains('open')) {
      toggleText.textContent = 'Fechar explicação −';
    } else {
      toggleText.textContent = 'Ver explicação +';
    }
  });
});

// 2. Perguntas Frequentes (FAQ) em acordeão
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const questionBtn = item.querySelector('.faq-question');
  questionBtn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Fecha os outros itens antes de abrir o clicado
    faqItems.forEach((other) => other.classList.remove('open'));

    if (!isOpen) {
      item.classList.add('open');
    }
  });
});

// 3. Modal de agendamento de consulta
const btnAbrirModal = document.getElementById('btnAbrirModal');
const btnFecharModal = document.getElementById('btnFecharModal');
const modalAgendamento = document.getElementById('modalAgendamento');
const formAgendamento = document.getElementById('formAgendamento');
const msgSucesso = document.getElementById('msgSucesso');

btnAbrirModal.addEventListener('click', () => {
  modalAgendamento.classList.add('active');
  msgSucesso.style.display = 'none';
});

btnFecharModal.addEventListener('click', () => {
  modalAgendamento.classList.remove('active');
});

modalAgendamento.addEventListener('click', (evento) => {
  if (evento.target === modalAgendamento) {
    modalAgendamento.classList.remove('active');
  }
});

formAgendamento.addEventListener('submit', (evento) => {
  evento.preventDefault();
  msgSucesso.style.display = 'block';
  formAgendamento.reset();
});