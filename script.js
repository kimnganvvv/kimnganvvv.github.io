/**
 * Portfolio Script - Nguyen Thi Kim Ngan
 * Handles interactive features: Theme toggling, typewriter effect, project modals, scroll animations, and back-to-top button.
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initTypewriter();
    initProjectModals();
    initScrollAnimations();
    initScrollToTop();
});

// ==========================================
// 1. THEME MANAGER (DARK / LIGHT MODE)
// ==========================================
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ==========================================
// 2. TYPEWRITER EFFECT
// ==========================================
function initTypewriter() {
    const target = document.querySelector('.typewriter-text');
    if (!target) return;

    const phrases = JSON.parse(target.getAttribute('data-phrases') || '[]');
    if (phrases.length === 0) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            target.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            target.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    setTimeout(type, 1000);
}

// ==========================================
// 3. PROJECT DETAIL MODALS
// ==========================================
let projectData = {
    'proj-codereviewer': {
        title: 'Toolit AI Code Reviewer',
        duration: '2026',
        role: 'LLM Chatbot & Prompt Engineering',
        desc: 'An LLM-powered chatbot workflow that reviews source code, detects potential bugs, and provides structured, actionable improvement suggestions.',
        challenges: 'Keeping LLM feedback consistent, concise, and properly formatted across diverse code snippets and edge-case inputs.',
        solutions: 'Designed edge-case prompts, error handling mechanisms, and strict output formatting rules to stabilize responses.',
        results: 'Delivers consistent, structured code review suggestions while reducing ambiguous or off-topic responses.',
        tech: ['Python', 'LLM APIs', 'Prompt Engineering', 'Git']
    },
    'proj-eventbot': {
        title: 'Internal Event Management Chatbot (CRUD Assistant)',
        duration: '2026',
        role: 'AI Developer (Private / Internal Project - NDA)',
        desc: 'A conversational AI assistant enabling users to create, view, update, and delete events via natural language requests.',
        challenges: 'Handling ambiguous user requests, missing parameters (date/time), and preventing accidental event deletions.',
        solutions: 'Engineered edge-case handling, parameter validation, structured JSON tool-calling, and explicit confirmation guardrails before destructive actions.',
        results: 'Improved workflow safety and reliability for conversational event management without exposing internal company code or data.',
        tech: ['Python', 'LLM APIs', 'Tool-Calling', 'Structured JSON Outputs', 'Guardrails']
    },
    'proj-churn': {
        title: 'E-commerce Customer Segmentation & Churn Prediction',
        duration: '08/2026 - 09/2026',
        role: 'ML & Data Analytics',
        desc: 'End-to-end analytics and machine learning pipeline for e-commerce customer segmentation and churn prediction.',
        challenges: 'Integrating transactional data into a clean analytical model and comparing multiple classification algorithms fairly.',
        solutions: 'Built Star Schema data models in SQL Server, applied K-Means clustering for segmentation, and evaluated Logistic Regression, Random Forest, XGBoost, and LightGBM.',
        results: 'Delivered interactive Power BI dashboards highlighting key churn drivers and actionable retention insights.',
        tech: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SQL Server', 'Power BI']
    },
    'proj-fakenews': {
        title: 'Fake News Detection System',
        duration: '02/2026 - 05/2026',
        role: 'Data & NLP Analyst (Team size: 2)',
        desc: 'An intelligent information retrieval and verification platform designed to verify news authenticity against official Vietnamese legal codes.',
        challenges: 'Vietnamese legal text contains complex structures, abbreviations, and noise that complicate embedding and retrieval.',
        solutions: 'Built text preprocessing pipelines (tokenization, noise removal) and combined Advanced RAG concepts with Scikit-learn classification models.',
        results: 'Achieved ~80% classification accuracy and enabled fast retrieval of relevant legal references for verification.',
        tech: ['Python', 'NLP', 'RAG', 'Scikit-learn', 'Pandas', 'BeautifulSoup']
    },
    'proj-air': {
        title: 'Air Pollution Prediction - CNN-BiLSTM',
        duration: '06/2025 - 03/2026',
        role: 'Data Analyst & Deep Learning Developer (Team size: 2)',
        desc: 'A time-series predictive analytics system forecasting Air Quality Indices (AQI) in Ho Chi Minh City.',
        challenges: 'Complex missing data caused by sensor faults and non-linear feature correlations across time.',
        solutions: 'Applied KNN Imputation, performed in-depth EDA with Seaborn/Matplotlib, and fine-tuned a hybrid CNN-BiLSTM architecture.',
        results: 'Achieved R² = 0.98 (98.26%), MAE = 4.79 (outperforming Simple RNN at 11.41 and MLP at 21.54), and MAPE = 5.36%.',
        tech: ['Python', 'Pandas', 'NumPy', 'Deep Learning', 'CNN-BiLSTM', 'Seaborn']
    }
};

function initProjectModals() {
    const modal = document.getElementById('project-modal');
    const openBtns = document.querySelectorAll('.open-modal-btn');
    const closeBtn = document.querySelector('.modal-close');

    if (!modal || !closeBtn) return;

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projId = btn.getAttribute('data-project');
            const data = projectData[projId];

            if (data) {
                document.getElementById('modal-title').textContent = data.title;
                document.getElementById('modal-date').innerHTML = `<i class="far fa-calendar-alt"></i> ${data.duration}`;
                document.getElementById('modal-role').innerHTML = `<strong>Role:</strong> ${data.role}`;
                document.getElementById('modal-desc').textContent = data.desc;
                document.getElementById('modal-challenges').textContent = data.challenges;
                document.getElementById('modal-solutions').textContent = data.solutions;
                document.getElementById('modal-results').textContent = data.results;

                const techContainer = document.getElementById('modal-tech');
                techContainer.innerHTML = '';
                data.tech.forEach(t => {
                    const span = document.createElement('span');
                    span.className = 'tech-badge';
                    span.textContent = t;
                    techContainer.appendChild(span);
                });

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ==========================================
// 4. SCROLL REVEAL ANIMATIONS
// ==========================================
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const progressIndicator = document.getElementById('scroll-progress');
        if (progressIndicator) {
            progressIndicator.style.width = scrolled + '%';
        }
    });
}

// ==========================================
// 5. SCROLL TO TOP
// ==========================================
function initScrollToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}