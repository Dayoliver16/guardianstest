//MENU E BANNER
// Efeito de scroll - adiciona fundo escuro ao rolar
$(window).scroll(function() {
    if ($(document).scrollTop() > 50) {
        $('.nav').addClass('affix');
        console.log("Scroll > 50px - Menu com fundo escuro");
    } else {
        $('.nav').removeClass('affix');
        console.log("Scroll < 50px - Menu transparente");
    }
});

// Menu hamburguer
$('.navTrigger').click(function() {
    $(this).toggleClass('active');
    console.log("Clicked menu");
    $("#mainListDiv").toggleClass("show_list");
    $("#mainListDiv").fadeIn();
});

// Inicialização do Swiper Slider
const swiper = new Swiper('.hero-slider .swiper-container', {
    loop: true,
    speed: 1000,
    parallax: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.hero-slider .swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.hero-slider .swiper-button-next',
        prevEl: '.hero-slider .swiper-button-prev',
    },
    effect: 'slide',
    grabCursor: true,
});

// Carrega as imagens de fundo do slider
document.querySelectorAll('.slide-bg-image').forEach(function(slide) {
    const bgImage = slide.getAttribute('data-background');
    if (bgImage) {
        slide.style.backgroundImage = 'url(' + bgImage + ')';
    }
});

// Para mobile - toggle do dropdown
$('.dropdown > a').click(function(e) {
    if ($(window).width() <= 768) {
        e.preventDefault();
        e.stopPropagation();
        $(this).parent('.dropdown').toggleClass('active');
    }
});
// =======================================================
    // 2. CARROSSEL DE NÚCLEOS REGIONAIS (COM LOOP INFINITO)
    // =======================================================
    
    // Pegando os elementos do carrossel
    const track = document.getElementById('track');
    const items = document.querySelectorAll('.carousel-item');
    const btnPrev = document.querySelector('.btn-prev');
    const btnNext = document.querySelector('.btn-next');
    
    // Verifica se o carrossel existe na página
    if (track && items.length > 0 && btnPrev && btnNext) {
        
        const totalItems = items.length;      // Número total de cards
        const itemsPerScreen = 3;              // Quantos cards aparecem por vez
        let currentIndex = 0;                  // Índice atual do carrossel
        
        // Função que atualiza a posição do carrossel
        function updateCarousel() {
            // Pega a largura do primeiro card
            const itemWidth = items[0].offsetWidth;
            // Pega o gap (espaço) entre os cards
            const gap = 20;
            // Calcula quanto deve deslocar
            const deslocamento = currentIndex * (itemWidth + gap);
            // Aplica o deslocamento no track
            track.style.transform = `translateX(-${deslocamento}px)`;
        }
        
        // Função para mover o carrossel (loop infinito)
        function moveSlide(direction) {
            // Atualiza o índice baseado na direção (-1 = voltar, +1 = avançar)
            currentIndex += direction;
            
            // LOOP INFINITO: se passou do último, volta ao primeiro
            if (currentIndex > totalItems - itemsPerScreen) {
                currentIndex = 0;
            }
            // LOOP INFINITO: se voltou antes do primeiro, vai ao último
            else if (currentIndex < 0) {
                currentIndex = totalItems - itemsPerScreen;
            }
            
            // Move o carrossel para a nova posição
            updateCarousel();
        }
        
        // Adiciona evento de clique no botão "próximo"
        btnNext.addEventListener('click', function() {
            moveSlide(1);
        });
        
        // Adiciona evento de clique no botão "anterior"
        btnPrev.addEventListener('click', function() {
            moveSlide(-1);
        });
        
        // Quando a tela for redimensionada, recalcula a posição
        window.addEventListener('resize', function() {
            updateCarousel();
        });
        
        // Inicializa o carrossel na primeira posição
        updateCarousel();
    }
    