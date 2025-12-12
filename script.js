

document.addEventListener('DOMContentLoaded', function() {
    // Seletores corrigidos usando os IDs definidos no HTML
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = document.getElementById('menu-icon'); // Ícone fa-bars/fa-xmark

    if (menuToggle && navMenu && menuIcon) {
        
        // Adiciona o evento de clique ao botão do menu (hambúrguer)
        menuToggle.addEventListener('click', function() {
            // 1. Alterna a classe 'active' no menu: isso o mostra/esconde via CSS
            navMenu.classList.toggle('active');
            
            // 2. Altera o ícone de Hambúrguer (fa-bars) para 'X' (fa-xmark)
            if (navMenu.classList.contains('active')) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-xmark');
                menuToggle.setAttribute('aria-label', 'Fechar Menu');
            } else {
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
                menuToggle.setAttribute('aria-label', 'Abrir Menu');
            }
        });
        
        // 3. Opcional: Fechar o menu ao clicar em qualquer link (Melhora a UX mobile)
        const menuLinks = navMenu.querySelectorAll('a');
        
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    // Retorna o ícone para hambúrguer
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                    menuToggle.setAttribute('aria-label', 'Abrir Menu');
                }
            });
        });

    } else {
        console.error("Erro: Um ou mais elementos do menu não foram encontrados no DOM. Verifique os IDs/Classes.");
    }
});


// 1. Seleciona todos os elementos que devem ser revelados
const revealElements = document.querySelectorAll('.reveal-element');

// 2. Opções para o Intersection Observer
const observerOptions = {
    root: null, // Observa a viewport (janela de visualização)
    rootMargin: '0px',
    threshold: 0.1 // Dispara quando 10% do elemento está visível
};

// 3. Função de callback do Observer
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Se o elemento estiver visível, adiciona a classe 'visible'
            entry.target.classList.add('visible');
            
            // Para de observar o elemento para que a animação não se repita ao rolar para cima e para baixo
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 4. Aplica o observador a todos os elementos
revealElements.forEach(element => {
    observer.observe(element);
});