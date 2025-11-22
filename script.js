// Função de navegação suave
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Contador de visitantes
function incrementVisitors() {
    const countElement = document.getElementById('visitorCount');
    if (!countElement) return;
    
    let currentCount = parseInt(localStorage.getItem('visitorCount')) || 0;
    currentCount++;
    localStorage.setItem('visitorCount', currentCount);
    countElement.textContent = currentCount;
    
    // Animação de "pop"
    countElement.style.transition = 'transform 0.2s ease';
    countElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        countElement.style.transform = 'scale(1)';
    }, 200);
    
    // Mostrar notificação
    showCoinNotification();
}

// Função para mostrar notificação de moeda coletada
function showCoinNotification() {
    // Remover notificação existente se houver
    const existing = document.getElementById('coinNotification');
    if (existing) {
        existing.remove();
    }
    
    // Obter posição do contador
    const counter = document.getElementById('visitorCounter');
    if (!counter) {
        console.error('Counter element not found');
        return;
    }
    
    const rect = counter.getBoundingClientRect();
    
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.id = 'coinNotification';
    notification.style.cssText = `
        position: fixed;
        top: ${rect.bottom + 15}px;
        left: ${rect.left + (rect.width / 2) - 30}px;
        transform: translateX(-50%);
        background: white;
        border: 3px solid #2d3e50;
        border-radius: 8px;
        padding: 14px 28px;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 6px 6px 0 0 #2d3e50;
        z-index: 9999;
        animation: slideDownNotif 0.4s ease forwards;
        white-space: nowrap;
        max-width: 90vw;
    `;
    
    notification.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#2d3e50" stroke-width="3" fill="#f4c430"/>
        </svg>
        <span style="font-family: 'Press Start 2P', monospace; font-size: 11px; color: #2d3e50; line-height: 1.4;">
            +1 Coin Collected!
        </span>
    `;
    
    // Adicionar estilo de animação
    if (!document.getElementById('coinNotificationStyle')) {
        const style = document.createElement('style');
        style.id = 'coinNotificationStyle';
        style.textContent = `
            @keyframes slideDownNotif {
                0% {
                    transform: translateX(-50%) translateY(-30px) scale(0.8);
                    opacity: 0;
                }
                50% {
                    transform: translateX(-50%) translateY(5px) scale(1.05);
                }
                100% {
                    transform: translateX(-50%) translateY(0) scale(1);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remover após 2.5 segundos
    setTimeout(() => {
        notification.style.transition = 'all 0.4s ease';
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-30px) scale(0.8)';
        setTimeout(() => notification.remove(), 400);
    }, 2500);
}

// Animação das barras de progresso
document.addEventListener('DOMContentLoaded', () => {
    // Carregar contador ao iniciar
    const savedCount = localStorage.getItem('visitorCount');
    const visitorCountElement = document.getElementById('visitorCount');
    if (savedCount && visitorCountElement) {
        visitorCountElement.textContent = savedCount;
    } else if (visitorCountElement) {
        visitorCountElement.textContent = '0';
    }
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    // Observer para animar as barras de progresso
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-fill');
                progressBars.forEach((bar, index) => {
                    const level = bar.dataset.level;
                    // Garantir que comece em 0%
                    bar.style.width = '0%';
                    // Animar para o valor final com delay escalonado
                    setTimeout(() => {
                        bar.style.width = level + '%';
                    }, 200 + (index * 150));
                });
                progressObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        progressObserver.observe(statsSection);
    }

    // Observer para animar os cards quando aparecem na tela
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar todos os cards
    const cards = document.querySelectorAll('.stat-card, .project-card');
    cards.forEach(card => {
        cardObserver.observe(card);
    });

    // Manipulação do formulário de contato
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            console.log('Formulário enviado:', { name, email, message });
            alert('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
        });
    }

    // Listeners para botões de navegação no footer
    document.querySelectorAll('.footer-link').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.target.dataset.target;
            if (target) {
                scrollToSection(target);
            }
        });
    });

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Adicionar partículas de fundo (opcional)
    createParticles();
});

// Função para criar partículas de fundo
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(0, 255, 136, 0.5);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }

    // Adicionar keyframes para animação das partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Easter egg: Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateCheatMode();
    }
});

function activateCheatMode() {
    document.body.style.animation = 'rainbow 2s infinite';
    alert('🎮 CHEAT CODE ATIVADO! +9999 XP');
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}
