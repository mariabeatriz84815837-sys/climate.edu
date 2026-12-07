
// =========================================
// CLIMATEEDU — CONFIGURAÇÕES PRINCIPAIS
// =========================================

const CONFIG = {

    // ALTERE O E-MAIL AQUI
    email: 'lunatech986@gmail.com',

    // ALTERE O INSTAGRAM AQUI
    instagram: 'https://www.instagram.com/climatedu_/',

    // ALTERE O WHATSAPP AQUI
    // Coloque o código do país, DDD e número.
    whatsapp: '5581997866115',

    

};


// =========================================
// CABEÇALHO E MENU HAMBÚRGUER
// =========================================

const header = document.querySelector('.header');

const menu = document.querySelector('#menu');

const toggle = document.querySelector('.menu-toggle');


function setMenu(open) {

    if (!menu || !toggle) return;

    menu.classList.toggle('open', open);

    toggle.setAttribute(
        'aria-expanded',
        String(open)
    );

    toggle.setAttribute(
        'aria-label',
        open ? 'Fechar menu' : 'Abrir menu'
    );

}


// Abrir e fechar o menu

toggle?.addEventListener('click', () => {

    setMenu(!menu.classList.contains('open'));

});


// Fechar o menu ao selecionar uma opção

menu?.querySelectorAll('a, button').forEach(element => {

    element.addEventListener('click', () => {

        setMenu(false);

    });

});


// Fechar ao clicar fora do cabeçalho

document.addEventListener('click', event => {

    if (header && !header.contains(event.target)) {

        setMenu(false);

    }

});


// Fechar usando a tecla Escape

document.addEventListener('keydown', event => {

    if (
        event.key === 'Escape' &&
        menu?.classList.contains('open')
    ) {

        setMenu(false);
        toggle.focus();

    }

});


// =========================================
// EFEITO DO CABEÇALHO AO ROLAR A PÁGINA
// =========================================

function updateHeader() {

    header?.classList.toggle(
        'scrolled',
        window.scrollY > 35
    );

}

window.addEventListener(
    'scroll',
    updateHeader,
    { passive: true }
);

updateHeader();


// =========================================
// POP-UP QUERO PARTICIPAR
// =========================================

const dialog = document.querySelector('#participar-dialog');


// Abrir o pop-up

document.querySelectorAll('[data-participar]').forEach(button => {

    button.addEventListener('click', () => {

        dialog?.showModal();

    });

});


// Fechar o pop-up

dialog?.querySelector('.close-dialog')
    ?.addEventListener('click', () => {

        dialog.close();

    });


// Fechar ao clicar fora do pop-up

dialog?.addEventListener('click', event => {

    if (event.target === dialog) {

        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {

            dialog.close();

        }

    }

});


// =========================================
// LINKS DE CONTATO
// =========================================


// Instagram

document.querySelectorAll('[data-instagram]').forEach(link => {

    link.href = CONFIG.instagram;

});


// E-mail

document.querySelectorAll('[data-email]').forEach(link => {

    if (CONFIG.email) {

        link.href = 'mailto:' + CONFIG.email;

    } else {

        link.hidden = true;

    }

});


// WhatsApp

document.querySelectorAll('[data-whatsapp]').forEach(link => {

    if (CONFIG.whatsapp) {

        link.href =
            'https://wa.me/' +
            CONFIG.whatsapp.replace(/\D/g, '');

    } else {

        link.hidden = true;

    }

});
// ATUALIZAÇÃO AUTOMÁTICA DO ANO

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =========================================
// CLIMATEEDU — INTERATIVIDADE DO APLICATIVO
// =========================================

(() => {

    // Executar apenas na página Aplicativo

    if (!document.body.classList.contains('app-page')) return;


    // =========================================
    // INFORMAÇÕES DOS POP-UPS
    // Altere os textos das funcionalidades aqui
    // =========================================

    const resources = {

        missoes: {

            emoji: '🌱',

            title: 'Missões sustentáveis',

            description:

                'As missões incentivam pequenas atitudes ambientais. Você escolhe uma atividade, consulta as orientações, coloca o conhecimento em prática e registra sua experiência.',

            items: [

                '🌳 Plantio e cuidado de árvores',

                '💧 Economia de água',

                '♻️ Separação de resíduos',

                '🛢️ Descarte correto do óleo',

                '🚲 Mobilidade sustentável',

                '🌎 Conscientização ambiental'

            ],

            note:

                'Algumas missões podem passar por análise ou validação antes de serem reconhecidas.'

        },


        trilhas: {

            emoji: '📚',

            title: 'Trilhas de aprendizagem',

            description:

                'Percursos educativos organizados em etapas, com explicações, questionários, desafios e atividades para aprofundar seus conhecimentos.',

            items: [

                'Mudanças climáticas',

                'Aquecimento global',

                'Biodiversidade',

                'Consumo consciente',

                'Gestão de resíduos',

                'Energia renovável',

                'Recursos hídricos',

                'Pegada de carbono e sustentabilidade'

            ]

        },


        gamificacao: {

            emoji: '🏅',

            title: 'Gamificação',

            description:

                'Uma jornada de evolução que valoriza a participação e incentiva a continuidade da aprendizagem por meio de conquistas e desafios.',

            items: [

                'Eco créditos',

                'Medalhas e conquistas',

                'Níveis e rankings',

                'Avatares personalizados',

                'Sequências de atividades',

                'Metas individuais e coletivas'

            ],

            note:

                'Os eco créditos são pontos virtuais da plataforma, não créditos oficiais de carbono.'

        },


        comunidades: {

            emoji: '🤝',

            title: 'Comunidades',

            description:

                'Um espaço para conectar professores, estudantes, turmas e projetos ambientais, incentivando a aprendizagem e a participação coletiva.',

            items: [

                'Criação de comunidades por professores',

                'Missões e desafios coletivos',

                'Participação de estudantes',

                'Envio de fotografias e relatos',

                'Painel de acompanhamento e validações',

                'Visualização da evolução coletiva'

            ],

            note:

                'Não é necessário pertencer a uma escola para participar das atividades abertas.'

        },


        membro: {

            emoji: '🌎',

            title: 'Seja membro',

            description:

                'Uma experiência ampliada para quem deseja aprofundar sua participação e desenvolver novas habilidades de mobilização e liderança ambiental.',

            items: [

                'Medalhas e símbolos exclusivos',

                'Reconhecimento no perfil',

                'Missões especiais',

                'Trilhas personalizadas',

                'Desafios de longo prazo',

                'Mobilização e liderança ambiental'

            ],

            note:

                'A participação como membro é opcional. As funções essenciais permanecem abertas a todos.'

        },


        ecobot: {

            emoji: '🤖',

            title: 'EcoBot',

            description:

                'Um assistente educativo com inteligência artificial, pensado para facilitar o acesso ao conhecimento ambiental.',

            items: [

                'Esclarecimento de dúvidas ambientais',

                'Explicação de conceitos',

                'Sugestão de conteúdos educativos',

                'Indicação de missões relacionadas aos seus interesses'

            ]

        },


        calculadora: {

            emoji: '🌍',

            title: 'Calculadora de carbono',

            description:

                'Uma ferramenta educativa que ajuda a compreender a pegada de carbono associada aos hábitos do cotidiano.',

            items: [

                'Hábitos de transporte',

                'Consumo de energia',

                'Alimentação',

                'Geração de resíduos',

                'Sugestões de hábitos mais conscientes'

            ],

            note:

                'Os resultados são estimativas educativas e não substituem medições oficiais.'

        },


        carteira: {

            emoji: '🌿',

            title: 'Carteira de impacto',

            description:

                'Um espaço que reúne os registros das suas ações e ajuda a visualizar sua participação ambiental ao longo do tempo.',

            items: [

                'Missões realizadas',

                'Árvores plantadas',

                'Água economizada',

                'Resíduos reciclados',

                'Estimativas de CO₂e evitado'

            ],

            note:

                'Os indicadores ambientais possuem finalidade educativa.'

        },


        bolhas: {

            emoji: '☁️',

            title: 'Bolhas de carbono',

            description:

                'Um recurso visual e interativo que representa o conceito de emissões de carbono de maneira mais simples e acessível.',

            items: [

                'Visualização das emissões',

                'Compreensão da pegada de carbono',

                'Educação climática interativa',

                'Reflexão sobre os impactos das atividades humanas'

            ]

        }

    };


    // =========================================
    // POP-UP DAS FUNCIONALIDADES
    // =========================================

    const modal = document.getElementById('cl-resource-dialog');

    const modalEmoji = document.getElementById('cl-modal-emoji');

    const modalTitle = document.getElementById('cl-modal-title');

    const modalDescription = document.getElementById(
        'cl-modal-description'
    );

    const modalList = document.getElementById('cl-modal-list');

    const modalNote = document.getElementById('cl-modal-note');

    const modalClose = document.getElementById('cl-modal-close');

    const modalBack = document.getElementById('cl-modal-back');

    let lastTrigger = null;


    function openResource(key, trigger) {

        const resource = resources[key];

        if (!resource || !modal || modal.open) return;

        lastTrigger = trigger;

        modalEmoji.textContent = resource.emoji;

        modalTitle.textContent = resource.title;

        modalDescription.textContent = resource.description;

        modalList.replaceChildren();


        // Criar os tópicos de cada funcionalidade

        resource.items.forEach(item => {

            const li = document.createElement('li');

            li.textContent = item;

            modalList.appendChild(li);

        });


        // Exibir observação somente quando existir

        modalNote.textContent = resource.note || '';

        modalNote.hidden = !resource.note;


        // Abrir janela

        modal.showModal();

        document.body.classList.add('cl-dialog-open');

        modalClose.focus();

    }


    document.querySelectorAll('[data-resource]').forEach(button => {

        button.addEventListener('click', () => {

            openResource(button.dataset.resource, button);

        });

    });


    function closeResource() {

        if (modal && modal.open) {

            modal.close();

        }

    }


    if (modal) {

        modalClose.addEventListener('click', closeResource);

        modalBack.addEventListener('click', closeResource);


        // Fechar ao clicar fora da janela

        modal.addEventListener('click', event => {

            if (event.target !== modal) return;

            const rect = modal.getBoundingClientRect();

            const outside =

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom;

            if (outside) closeResource();

        });


        // Restaurar o scroll e o foco após fechar

        modal.addEventListener('close', () => {

            document.body.classList.remove('cl-dialog-open');

            if (lastTrigger) {

                lastTrigger.focus({ preventScroll: true });

            }

        });

    }


    // =========================================
    // CARROSSEL
    // =========================================

    const carousel = document.getElementById('cl-carousel');

    const prev = document.getElementById('cl-prev');

    const next = document.getElementById('cl-next');

    const progress = document.getElementById(
        'cl-carousel-progress'
    );

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );


    if (carousel && prev && next) {

        function getStep() {

            const card = carousel.querySelector(
                '.cl-resource-card'
            );

            if (!card) return carousel.clientWidth;

            const gap = parseFloat(
                getComputedStyle(carousel).columnGap
            ) || 0;

            return card.getBoundingClientRect().width + gap;

        }


        function moveCarousel(direction) {

            carousel.scrollBy({

                left: getStep() * direction,

                behavior: reducedMotion.matches
                    ? 'auto'
                    : 'smooth'

            });

        }


        prev.addEventListener('click', () => {

            moveCarousel(-1);

        });


        next.addEventListener('click', () => {

            moveCarousel(1);

        });


        // Navegação pelo teclado

        carousel.addEventListener('keydown', event => {

            if (event.target !== carousel) return;

            if (event.key === 'ArrowRight') {

                event.preventDefault();

                moveCarousel(1);

            }

            if (event.key === 'ArrowLeft') {

                event.preventDefault();

                moveCarousel(-1);

            }

        });


        // Atualizar setas e barra de progresso

        function updateCarousel() {

            const maxScroll = Math.max(

                0,

                carousel.scrollWidth - carousel.clientWidth

            );

            prev.disabled = carousel.scrollLeft <= 2;

            next.disabled = carousel.scrollLeft >= maxScroll - 2;


            if (progress) {

                const visiblePercent = Math.min(

                    100,

                    carousel.clientWidth /
                    Math.max(1, carousel.scrollWidth) * 100

                );

                const scrollPercent = maxScroll > 0

                    ? Math.max(
                        0,
                        Math.min(1, carousel.scrollLeft / maxScroll)
                      )

                    : 0;

                progress.style.width = visiblePercent + '%';

                progress.style.left =

                    scrollPercent * (100 - visiblePercent) + '%';

            }

        }


        carousel.addEventListener(

            'scroll',

            updateCarousel,

            { passive: true }

        );

        window.addEventListener('resize', updateCarousel);

        updateCarousel();

    }


    // =========================================
    // ABAS DO PERFIL
    // =========================================

    const tabs = Array.from(

        document.querySelectorAll('[data-profile-tab]')

    );

    const panels = document.querySelectorAll(
        '[data-profile-panel]'
    );


    function selectProfileTab(selected, focus = false) {

        tabs.forEach(tab => {

            const active = tab.dataset.profileTab === selected;

            tab.classList.toggle('active', active);

            tab.setAttribute('aria-selected', String(active));

            tab.tabIndex = active ? 0 : -1;

            if (active && focus) tab.focus();

        });


        panels.forEach(panel => {

            panel.hidden =

                panel.dataset.profilePanel !== selected;

        });

    }


    tabs.forEach((tab, index) => {

        tab.addEventListener('click', () => {

            selectProfileTab(tab.dataset.profileTab);

        });


        // Navegação acessível pelo teclado

        tab.addEventListener('keydown', event => {

            let targetIndex;

            if (event.key === 'ArrowRight') {

                targetIndex = (index + 1) % tabs.length;

            } else if (event.key === 'ArrowLeft') {

                targetIndex =

                    (index - 1 + tabs.length) % tabs.length;

            } else if (event.key === 'Home') {

                targetIndex = 0;

            } else if (event.key === 'End') {

                targetIndex = tabs.length - 1;

            } else {

                return;

            }

            event.preventDefault();

            selectProfileTab(

                tabs[targetIndex].dataset.profileTab,

                true

            );

        });

    });


    // =========================================
    // MEDALHAS INTERATIVAS
    // =========================================

    const medalDescriptions = {

        agua:

            '💧 Guardião da Água — reconhecimento por atitudes de economia e consumo consciente de água.',

        plantio:

            '🌳 Plantador do Futuro — reconhecimento pela participação em atividades de plantio e cuidado com árvores.',

        reciclagem:

            '♻️ Agente da Reciclagem — reconhecimento por ações de separação e descarte responsável de resíduos.',

        natureza:

            '🦋 Protetor da Natureza — reconhecimento pelo envolvimento em atividades de biodiversidade e conservação.'

    };


    const medalHint = document.getElementById('cl-medal-hint');

    const medals = document.querySelectorAll('[data-medal]');


    medals.forEach(medal => {

        medal.setAttribute('aria-pressed', 'false');

        medal.addEventListener('click', () => {

            medals.forEach(item => {

                item.classList.remove('selected');

                item.setAttribute('aria-pressed', 'false');

            });

            medal.classList.add('selected');

            medal.setAttribute('aria-pressed', 'true');

            if (medalHint) {

                medalHint.textContent =

                    medalDescriptions[medal.dataset.medal];

            }

        });

    });

})();


// =========================================
// CLIMATEEDU — FORMULÁRIO DE CONTATO
// =========================================

(() => {

    // Executar apenas na página de contato

    if (!document.body.classList.contains('contact-page')) {
        return;
    }

    // =========================================
    // ELEMENTOS DO FORMULÁRIO
    // =========================================

    const form = document.getElementById('contact-form');

    if (!form) return;

    const formHeading = document.getElementById(
        'cl-form-heading'
    );

    const notice = document.getElementById(
        'form-notice'
    );

    const submitButton = form.querySelector(
        '.submit-button'
    );

    const originalButton = submitButton.innerHTML;

    const successBox = document.getElementById(
        'cl-form-success'
    );

    const sendAgain = document.getElementById(
        'cl-send-again'
    );

    const message = document.getElementById(
        'message'
    );

    const counter = document.getElementById(
        'cl-character-count'
    );

    // =========================================
    // CONTADOR DE CARACTERES
    // =========================================

    function updateCounter() {

        if (!message || !counter) return;

        counter.textContent =

            message.value.length + ' / ' + message.maxLength;

    }

    if (message) {

        message.addEventListener('input', updateCounter);

        updateCounter();

    }

    // =========================================
    // MENSAGENS DO FORMULÁRIO
    // =========================================

    function showNotice(text, state = '') {

        notice.textContent = text;

        notice.dataset.state = state;

    }

    function resetButton() {

        submitButton.disabled = false;

        submitButton.innerHTML = originalButton;

    }

    // =========================================
    // MENSAGEM DE SUCESSO
    // =========================================

    function showSuccess() {

        form.reset();

        updateCounter();

        form.hidden = true;

        formHeading.hidden = true;

        successBox.hidden = false;

        successBox.focus({ preventScroll: true });

    }

    // =========================================
    // ENVIAR FORMULÁRIO VIA FORMSPREE
    // =========================================

    form.addEventListener('submit', async event => {

        event.preventDefault();

        // Impedir envios duplicados

        if (submitButton.disabled) return;

        // Proteção contra preenchimento automático

        const honeypot = form.querySelector(
            '[name="_gotcha"]'
        );

        if (honeypot && honeypot.value) return;

        // Estado de carregamento

        submitButton.disabled = true;

        submitButton.innerHTML =

            '<span>Enviando mensagem...</span>' +

            '<i class="fa-solid fa-spinner fa-spin" ' +
            'aria-hidden="true"></i>';

        showNotice(

            'Enviando sua mensagem...',

            'loading'

        );

        // Dados preenchidos pelo visitante

        const formData = new FormData(form);

        try {

            // Utiliza o mesmo link informado no HTML

            const response = await fetch(form.action, {

                method: 'POST',

                body: formData,

                headers: {

                    'Accept': 'application/json'

                }

            });

            const data = await response.json().catch(() => ({}));

            // Formspree confirmou o envio

            if (response.ok) {

                showSuccess();

                return;

            }

            // Limite temporário de envios

            if (response.status === 429) {

                showNotice(

                    'Muitas mensagens foram enviadas recentemente. Tente novamente em alguns instantes.',

                    'error'

                );

                return;

            }

            // Mensagens de erro retornadas pelo serviço

            if (Array.isArray(data.errors)) {

                const errors = data.errors

                    .map(error => error.message)

                    .filter(Boolean)

                    .join(' ');

                showNotice(

                    'Não foi possível enviar sua mensagem. ' +
                    (errors || 'Verifique os campos e tente novamente.'),

                    'error'

                );

            } else {

                showNotice(

                    'Não foi possível enviar sua mensagem. Tente novamente ou utilize outro canal de contato.',

                    'error'

                );

            }

        } catch (error) {

            // Falha de conexão

            showNotice(

                'Não conseguimos confirmar o envio. Verifique sua conexão e tente novamente se necessário.',

                'error'

            );

        } finally {

            resetButton();

        }

    });

    // =========================================
    // ENVIAR OUTRA MENSAGEM
    // =========================================

    sendAgain.addEventListener('click', () => {

        form.reset();

        updateCounter();

        resetButton();

        successBox.hidden = true;

        formHeading.hidden = false;

        form.hidden = false;

        showNotice(

            'Sua mensagem será encaminhada para a equipe Climate Edu.'

        );

        const nameField = document.getElementById('name');

        if (nameField) {

            nameField.focus();

        }

    });

    // =========================================
    // BOTÃO QUERO PARTICIPAR NA ABA CONTATO
    // =========================================

    const goToForm = document.getElementById(
        'cl-go-to-form'
    );

    const participateDialog = document.getElementById(
        'participar-dialog'
    );

    const formBox = document.getElementById(
        'cl-contact-form-box'
    );

    if (goToForm && participateDialog && formBox) {

        goToForm.addEventListener('click', event => {

            event.preventDefault();

            if (participateDialog.open) {

                participateDialog.close();

            }

            const reducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches;

            formBox.scrollIntoView({

                behavior: reducedMotion ? 'auto' : 'smooth',

                block: 'start'

            });

            const nameField = document.getElementById('name');

            if (!form.hidden && nameField) {

                nameField.focus({ preventScroll: true });

            } else if (!successBox.hidden) {

                successBox.focus({ preventScroll: true });

            }

        });

    }

})();

