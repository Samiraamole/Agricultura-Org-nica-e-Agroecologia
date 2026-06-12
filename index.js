document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURAÇÃO DOS DIREITOS AUTORAIS ---
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        // Altera o conteúdo dinamicamente para o ano atual do sistema
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- 2. FUNCIONALIDADE DE ALTO CONTRASTE ---
    const contrastToggle = document.getElementById('contrastToggle');
    
    if (contrastToggle) {
        // Checa se o usuário ativou o recurso na última visita
        const isHighContrastSaved = localStorage.getItem('highContrast') === 'true';

        // Reativa o modo se necessário
        if (isHighContrastSaved) {
            document.body.classList.add('high-contrast');
            contrastToggle.setAttribute('aria-pressed', 'true');
        }

        // Monitora o clique no botão para alternar o modo
        contrastToggle.addEventListener('click', () => {
            const isActivated = document.body.classList.toggle('high-contrast');
            
            // Grava na memória do navegador a preferência do usuário
            localStorage.setItem('highContrast', isActivated);
            
            // Avisa aos leitores de tela se o modo está ativado ou não
            contrastToggle.setAttribute('aria-pressed', isActivated ? 'true' : 'false');
        });
    }
});