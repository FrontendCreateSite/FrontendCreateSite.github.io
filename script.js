// Основной модуль приложения
class FrontSiteApp {
    constructor() {
        this.init();
    }

    init() {
        // Инициализация всех компонентов
        this.initLoader();
        this.initThemeSwitch();
        this.initNavigation();
        this.initScrollAnimations();
        this.initBackToTop();
        this.initCounterAnimation();
        this.initServiceCards();
        this.initContactCards();
        this.initFloatingShapes();
        this.initSmoothScroll();
        this.initParallaxEffect();
        this.initIntersectionObserver();
        this.initRippleEffect();
        this.initMobileMenu();
        
        // Запуск анимаций после загрузки
        window.addEventListener('load', () => {
            this.initTypewriterEffect();
            this.initParticleSystem();
            this.initCubeAnimation();
            this.initStatsAnimation();
        });
    }

    // Экран загрузки с улучшенными анимациями
    initLoader() {
        const loader = document.querySelector('.loader');
        const progressBar = document.querySelector('.loader-progress');
        const loaderText = document.querySelector('.loader-text');
        
        if (!loader) return;

        const texts = [
            'Инициализация системы...',
            'Загрузка компонентов...',
            'Оптимизация анимаций...',
            'Готово!'
        ];

        let progress = 0;
        let textIndex = 0;
        
        const updateLoader = () => {
            progress += Math.random() * 10 + 5;
            
            if (progress > 100) progress = 100;
            progressBar.style.width = `${progress}%`;

            // Меняем текст каждые 25% прогресса
            if (progress >= 25 * (textIndex + 1) && textIndex < texts.length - 1) {
                textIndex++;
                loaderText.style.opacity = '0';
                setTimeout(() => {
                    loaderText.textContent = texts[textIndex];
                    loaderText.style.opacity = '1';
                }, 300);
            }

            if (progress < 100) {
                setTimeout(updateLoader, 100 + Math.random() * 100);
            } else {
                // Завершение загрузки
                setTimeout(() => {
                    loader.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                    
                    // Инициализируем анимации после загрузки
                    this.initScrollAnimations();
                    this.initCounterAnimation();
                }, 500);
            }
        };

        updateLoader();
    }

    // Переключение темы
    initThemeSwitch() {
        const themeSwitch = document.getElementById('theme-switch');
        const mobileThemeSwitch = document.querySelector('.mobile-theme-switch .theme-switch-label');
        
        if (!themeSwitch) return;

        // Проверяем сохраненную тему
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeSwitch.checked = savedTheme === 'light';

        // Обработчик переключения темы
        const handleThemeChange = () => {
            const newTheme = themeSwitch.checked ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Анимация перехода
            document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
            setTimeout(() => {
                document.body.style.transition = '';
            }, 500);
        };

        themeSwitch.addEventListener('change', handleThemeChange);
        
        // Мобильный переключатель
        if (mobileThemeSwitch) {
            mobileThemeSwitch.addEventListener('click', () => {
                themeSwitch.checked = !themeSwitch.checked;
                themeSwitch.dispatchEvent(new Event('change'));
            });
        }

        // Синхронизация состояния переключателей
        themeSwitch.addEventListener('change', () => {
            if (mobileThemeSwitch) {
                const mobileSwitch = mobileThemeSwitch.previousElementSibling;
                if (mobileSwitch) mobileSwitch.checked = themeSwitch.checked;
            }
        });
    }

    // Навигация
    initNavigation() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!navbar || !hamburger) return;

        let lastScroll = 0;
        let ticking = false;

        // Показ/скрытие навигации при скролле
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const currentScroll = window.pageYOffset;
                    
                    if (currentScroll > lastScroll && currentScroll > 100) {
                        navbar.classList.add('hidden');
                    } else {
                        navbar.classList.remove('hidden');
                    }
                    
                    if (currentScroll > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                    
                    lastScroll = currentScroll;
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll);

        // Мобильное меню
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
            
            // Анимация пунктов меню
            if (navMenu.classList.contains('active')) {
                navLinks.forEach((link, index) => {
                    link.style.animation = `slideInRight 0.3s ease forwards ${index * 0.1}s`;
                    link.style.opacity = '0';
                    
                    setTimeout(() => {
                        link.style.animation = '';
                        link.style.opacity = '1';
                    }, 500);
                });
            }
        });

        // Закрытие меню при клике на ссылку
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Подсветка активного раздела
        this.initActiveSection();
    }

    // Подсветка активного раздела
    initActiveSection() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!sections.length || !navLinks.length) return;

        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
    }

    // Плавная прокрутка
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#' || !href.startsWith('#')) return;

                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight + 10;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Эффект пульсации
                    anchor.style.animation = 'pulse 0.5s';
                    setTimeout(() => {
                        anchor.style.animation = '';
                    }, 500);
                }
            });
        });
    }

    // Анимации при скролле
    initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.service-card, .feature-card, .contact-card, .stats-card, [data-animate]'
        );

        if (!animatedElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                        
                        // Дополнительные анимации для конкретных элементов
                        if (entry.target.classList.contains('service-card')) {
                            this.animateServiceCard(entry.target);
                        }
                        if (entry.target.classList.contains('feature-card')) {
                            this.animateFeatureCard(entry.target);
                        }
                    }, index * 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(element => observer.observe(element));
    }

    // Анимация карточек услуг
    animateServiceCard(card) {
        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = 'scale(1)';
            setTimeout(() => {
                icon.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                icon.style.transform = 'scale(1.2) rotate(5deg)';
                
                setTimeout(() => {
                    icon.style.transform = 'scale(1.1)';
                }, 500);
            }, 300);
        }
    }

    // Анимация карточек фич
    animateFeatureCard(card) {
        const iconWrapper = card.querySelector('.feature-icon-wrapper');
        if (iconWrapper) {
            iconWrapper.style.transform = 'scale(1)';
            setTimeout(() => {
                iconWrapper.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                iconWrapper.style.transform = 'scale(1.1) rotate(5deg)';
                
                setTimeout(() => {
                    iconWrapper.style.transform = 'scale(1)';
                }, 500);
            }, 300);
        }
    }

    // Кнопка "Наверх"
    initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        
        if (!backToTopBtn) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Анимация кнопки
            backToTopBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                backToTopBtn.style.transform = '';
            }, 200);
        });
    }

    // Анимация счетчиков
    initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number');
        
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(counter => {
                        this.animateCounter(counter);
                    });
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(document.querySelector('.about-stats'));
    }

    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
                
                // Анимация завершения
                counter.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    counter.style.transform = 'scale(1)';
                }, 300);
            }
        };

        updateCounter();
        
        // Анимация прогресс-баров
        const progressBars = document.querySelectorAll('.stat-progress');
        progressBars.forEach(bar => {
            bar.style.transition = 'width 2s ease';
            bar.style.width = bar.style.width || '100%';
        });
    }

    // Эффект печатающегося текста
    initTypewriterEffect() {
        const heroSubtitle = document.querySelector('.hero-subtitle');
        
        if (!heroSubtitle) return;

        const originalText = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroSubtitle.textContent += originalText.charAt(i);
                i++;
                
                // Случайная задержка для естественного эффекта
                const delay = Math.random() * 30 + 20;
                setTimeout(typeWriter, delay);
            }
        };

        setTimeout(typeWriter, 1500);
    }

    // Система частиц
    initParticleSystem() {
        const particlesContainer = document.querySelector('.floating-shapes');
        
        if (!particlesContainer) return;

        const particleCount = 20;
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'shape';
            
            // Случайные параметры
            const size = Math.random() * 100 + 50;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 20;
            const delay = Math.random() * 10;
            const color = `rgba(99, 102, 241, ${Math.random() * 0.1 + 0.05})`;
            
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                top: ${posY}%;
                left: ${posX}%;
                background: ${color};
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
            `;
            
            particlesContainer.appendChild(particle);
            particles.push(particle);
        }
    }

    // Анимация куба
    initCubeAnimation() {
        const cube = document.querySelector('.floating-cube');
        
        if (!cube) return;

        let angleX = 0;
        let angleY = 0;
        
        const animateCube = () => {
            angleX += 0.5;
            angleY += 0.5;
            
            cube.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
            
            requestAnimationFrame(animateCube);
        };

        animateCube();
    }

    // Плавающие формы
    initFloatingShapes() {
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach(shape => {
            // Добавляем случайные параметры анимации
            const duration = parseFloat(shape.style.animationDuration || '20s');
            const delay = parseFloat(shape.style.animationDelay || '0s');
            
            shape.style.animation = `shapeFloat ${duration}s infinite ease-in-out ${delay}s`;
        });
    }

    // Эффект параллакса
    initParallaxEffect() {
        const parallaxElements = document.querySelectorAll('.floating-shapes, .animated-grid');
        
        if (!parallaxElements.length) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = index === 0 ? 0.05 : 0.02;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Наблюдатель пересечений
    initIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, {
            threshold: 0.1
        });

        document.querySelectorAll('.service-card, .feature-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Эффект ряби
    initRippleEffect() {
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn-primary, .btn-secondary, .contact-link')) {
                const button = e.target;
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.5);
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    width: ${size}px;
                    height: ${size}px;
                    top: ${y}px;
                    left: ${x}px;
                    pointer-events: none;
                `;
                
                button.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            }
        });
    }

    // Мобильное меню
    initMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (!hamburger || !navMenu) return;

        // Закрытие меню при клике снаружи
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Закрытие меню при нажатии Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Инициализация карточек услуг
    initServiceCards() {
        const serviceCards = document.querySelectorAll('.service-card');
        
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const glow = card.querySelector('.service-glow');
                if (glow) {
                    glow.style.opacity = '1';
                }
                
                // Анимация иконки
                const icon = card.querySelector('.service-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.2) rotate(10deg)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const glow = card.querySelector('.service-glow');
                if (glow) {
                    glow.style.opacity = '0';
                }
                
                // Возврат иконки
                const icon = card.querySelector('.service-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }

    // Инициализация контактных карточек
    initContactCards() {
        const contactCards = document.querySelectorAll('.contact-card');
        
        contactCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const iconBg = card.querySelector('.contact-icon-bg');
                if (iconBg) {
                    iconBg.style.animation = 'pulse 1s infinite';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const iconBg = card.querySelector('.contact-icon-bg');
                if (iconBg) {
                    iconBg.style.animation = '';
                }
            });
        });
    }

    // Анимация статистики
    initStatsAnimation() {
        const statsCard = document.querySelector('.stats-card');
        
        if (!statsCard) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = document.querySelectorAll('.stat-progress');
                    progressBars.forEach((bar, index) => {
                        setTimeout(() => {
                            bar.style.width = bar.style.width || '100%';
                        }, index * 300);
                    });
                }
            });
        }, { threshold: 0.5 });

        observer.observe(statsCard);
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    const app = new FrontSiteApp();
    
    // Глобальные обработчики
    window.addEventListener('resize', () => {
        // Пересчет анимаций при изменении размера окна
        app.initParallaxEffect();
    });
    
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            window.scrollTo(0, window.scrollY);
            app.initParallaxEffect();
        }, 100);
    });
    
    // Добавляем CSS для ripple эффекта
    if (!document.querySelector('#ripple-style')) {
        const rippleStyle = document.createElement('style');
        rippleStyle.id = 'ripple-style';
        rippleStyle.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleStyle);
    }
});

// Улучшенная обработка касаний для мобильных устройств
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Предотвращение контекстного меню на мобильных
document.addEventListener('contextmenu', (e) => {
    if (window.innerWidth <= 768) {
        e.preventDefault();
    }
});

// Оптимизация для слабых устройств
const isLowEndDevice = () => {
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    return hardwareConcurrency <= 2 || memory <= 2;
};

if (isLowEndDevice()) {
    // Упрощаем анимации на слабых устройствах
    document.querySelectorAll('.floating-shapes, .code-particles').forEach(el => {
        el.style.display = 'none';
    });
    
    // Отключаем сложные эффекты
    document.body.classList.add('low-end-device');
}

// Добавляем класс для анимации загрузки
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Анимация для заголовка
    const titleWords = document.querySelectorAll('.title-word');
    titleWords.forEach((word, index) => {
        word.style.animationDelay = `${0.2 + index * 0.2}s`;
    });
});