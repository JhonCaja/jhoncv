document.addEventListener('DOMContentLoaded', function() {
            // --- Lógica para el slider del Hero ---
            const slides = document.querySelectorAll('.slider-slide');
            let currentSlide = 0;
            
            function showSlide(index) {
                slides.forEach((slide, i) => {
                    slide.classList.remove('active');
                    if (i === index) {
                        slide.classList.add('active');
                    }
                });
            }

            function nextSlide() {  
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            }

            // Iniciar el slider si existen slides
            if (slides.length > 0) {
                showSlide(currentSlide);
                setInterval(nextSlide, 5000); // Cambia de slide cada 5 segundos
            }


            // --- Lógica para la animación en scroll ---
            const revealElements = document.querySelectorAll('.reveal');

            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target); // Para que la animación ocurra solo una vez
                    }
                });
            }, { threshold: 0.1 }); // Se activa cuando el 10% del elemento es visible

            revealElements.forEach(el => {
                revealObserver.observe(el);
            });

            // --- Lógica para la barra de navegación ---
            const header = document.getElementById('main-header');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('nav-scrolled');
                } else {
                    header.classList.remove('nav-scrolled');
                }
            });

            // --- Lógica para el menú móvil ---
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            
            if (mobileMenuButton && mobileMenu) {
                mobileMenuButton.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });
                
                // Cierra el menú móvil al hacer clic en un enlace
                mobileMenu.addEventListener('click', (e) => {
                    if(e.target.tagName === 'A'){
                        mobileMenu.classList.add('hidden');
                    }
                });
            }


            // --- Lógica para el filtro del portafolio ---
            const filterButtons = document.querySelectorAll('#portfolio-filters .filter-btn');
            const portfolioItems = document.querySelectorAll('#portfolio-grid .portfolio-item');

            if (filterButtons.length > 0 && portfolioItems.length > 0) {
                filterButtons.forEach(button => {
                    button.addEventListener('click', (e) => {
                        e.preventDefault(); // Previene que el enlace 'a' navegue
                        // Manejar la clase 'active' en los botones
                        filterButtons.forEach(btn => btn.classList.remove('active'));
                        button.classList.add('active');

                        const filter = button.dataset.filter;
                        
                        // Seleccionamos los contenedores 'a' de los items
                        const portfolioLinks = document.querySelectorAll('#portfolio-grid > a');

                        portfolioLinks.forEach(link => {
                            const item = link.querySelector('.portfolio-item');
                            link.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
                            link.style.transform = 'scale(0.95)';
                            link.style.opacity = '0';
                            
                            setTimeout(() => {
                                link.style.display = 'none';
                                if (filter === 'all' || item.dataset.category === filter) {
                                   link.style.display = 'block';
                                   setTimeout(() => {
                                       link.style.opacity = '1';
                                       link.style.transform = 'scale(1)';
                                   }, 20);
                                }
                            }, 300);
                        });
                    });
                });
            }
        });

function enviarWhatsApp(event) {
    event.preventDefault(); // Evita que la página se recargue

    // 1. Reemplaza con tu número (código de país + número sin espacios ni +)
    const telefono = "51937273210"; 

    // 2. Capturamos los datos de los inputs
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

    // 3. Creamos el mensaje estructurado
    const texto = `*Nuevo mensaje para Desarrollo Web*%0A%0A` +
                  `*Nombre:* ${nombre}%0A` +
                  `*Email:* ${email}%0A` +
                  `*Mensaje:* ${mensaje}`;

    // 4. Construimos la URL de WhatsApp
    const url = `https://wa.me/${telefono}?text=${texto}`;

    // 5. Abrimos en una nueva pestaña
    window.open(url, '_blank');
}
