/* ==========================================================================
   QUARTZOMASSA — interações
   ========================================================================== */
(function () {
  'use strict';

  /* ---- Header: estado ao rolar ---- */
  const header = document.querySelector('.header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile ---- */
  const burger = document.querySelector('.burger');
  const drawer = document.querySelector('.mobile-nav');
  if (burger && drawer) {
    const toggle = (open) => {
      const willOpen = open ?? !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', willOpen);
      burger.classList.toggle('is-open', willOpen);
      document.body.style.overflow = willOpen ? 'hidden' : '';
    };
    burger.addEventListener('click', () => toggle());
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => toggle(false))
    );
  }

  /* ---- Reveal on scroll ---- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---- Marquees: duplica conteúdo para loop perfeito ---- */
  document.querySelectorAll('.marquee__track').forEach((track) => {
    track.innerHTML += track.innerHTML;
  });

  /* ---- Ano dinâmico no rodapé ---- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Formulário de contato -> WhatsApp ---- */
  const form = document.querySelector('#contato-form');
  if (form) {
    const WPP = '5527921226161'; // mesmo número do site original; ajuste se necessário
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const nome = (form.nome.value || '').trim();
      const email = (form.email.value || '').trim();
      const wpp = (form.whatsapp.value || '').trim();
      const msg = (form.mensagem.value || '').trim();

      if (!nome || !wpp) {
        const aviso = form.querySelector('.form__note');
        if (aviso) {
          aviso.textContent = '⚠ Preencha ao menos nome e WhatsApp.';
          aviso.style.color = '#ffb09a';
        }
        return;
      }

      const texto =
        `Olá, Quartzomassa! Sou *${nome}*.%0A` +
        (email ? `E-mail: ${email}%0A` : '') +
        `WhatsApp: ${wpp}%0A%0A` +
        (msg ? `${encodeURIComponent(msg)}` : 'Gostaria de tirar algumas dúvidas sobre os produtos.');

      window.open(`https://wa.me/${WPP}?text=${texto}`, '_blank', 'noopener');
    });
  }
})();
