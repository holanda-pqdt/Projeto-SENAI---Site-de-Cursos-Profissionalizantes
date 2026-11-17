/* ============================================================
   AKVA - Funções compartilhadas (menu, datas, avisos, animações)
   ============================================================ */

const App = (() => {
  // Converte uma data AAAA-MM-DD para o formato brasileiro DD/MM/AAAA.
  const fmtData = (iso) => iso.split('-').reverse().join('/');

  // Cria datas locais para considerar corretamente o começo e o fim dos períodos.
  const diaInicio = (iso) => new Date(iso + 'T00:00:00');
  const diaFim = (iso) => new Date(iso + 'T23:59:59');

  // Calcula se as inscrições estão abertas, em breve ou encerradas.
  function status(c) {
    const hoje = new Date();
    const ini = diaInicio(c.inscricaoInicio);
    const fim = diaFim(c.inscricaoFim);
    const dia = 86400000;
    if (hoje < ini) {
      const d = Math.ceil((ini - hoje) / dia);
      return { tipo: 'breve', rotulo: 'Em breve', texto: `Inscrições abrem em ${d} ${d === 1 ? 'dia' : 'dias'}`, dias: d };
    }
    if (hoje > fim) return { tipo: 'encerrada', rotulo: 'Encerradas', texto: 'Inscrições encerradas', dias: 0 };
    const d = Math.ceil((fim - hoje) / dia);
    return {
      tipo: 'aberta',
      rotulo: 'Inscrições abertas',
      texto: d === 1 ? 'Último dia para se inscrever' : `Faltam ${d} dias para encerrar`,
      dias: d
    };
  }

  // Converte a posição atual no período de inscrições em porcentagem.
  function progressoInscricao(c) {
    const hoje = new Date();
    const ini = diaInicio(c.inscricaoInicio);
    const fim = diaFim(c.inscricaoFim);
    return Math.max(0, Math.min(100, ((hoje - ini) / (fim - ini)) * 100));
  }

  // ---------- Menu ----------
  function montarMenu(ativa) {
    const el = document.getElementById('menu');
    if (!el) return;

    // Busca o usuário atual para exibir seu nome ou o botão de entrar.
    const u = Auth.usuarioAtual();
    el.className = 'menu';
    el.innerHTML = `
      <div class="menu-in">
        <a href="cursos.html" class="logo" aria-label="AKVA - início">
          <span class="logo-marca">A</span><span>AKVA</span>
        </a>
        <button class="menu-btn" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-links">
          <span></span><span></span><span></span>
        </button>
        <nav class="menu-links" id="menu-links">
          <a href="cursos.html" class="${ativa === 'cursos' ? 'ativo' : ''}">Cursos</a>
          <a href="detalhes.html" class="${ativa === 'detalhes' ? 'ativo' : ''}">Detalhes e escolha</a>
          ${u
            ? `<div class="usuario">
                 <span class="avatar"></span>
                 <span class="usuario-nome"></span>
                 <button class="btn btn-ghost btn-sm" id="btn-sair" type="button">Sair</button>
               </div>`
            : '<a class="btn btn-primary btn-sm" href="login.html">Entrar</a>'}
        </nav>
      </div>`;

    if (u) {
      el.querySelector('.avatar').textContent = (u.nome || u.usuario).charAt(0).toUpperCase();
      el.querySelector('.usuario-nome').textContent = (u.nome || u.usuario).split(' ')[0];
      el.querySelector('#btn-sair').addEventListener('click', Auth.sair);
    }

    const btn = el.querySelector('.menu-btn');
    btn.addEventListener('click', () => {
      const aberto = el.classList.toggle('aberto');
      btn.setAttribute('aria-expanded', aberto);
    });

    const onScroll = () => el.classList.toggle('rolou', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------- Aviso (toast) ----------
  function toast(msg, tipo = 'ok') {
    // Cria o contêiner de avisos uma única vez.
    let box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts';
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    const t = document.createElement('div');
    t.className = 'toast toast-' + tipo;
    t.textContent = msg;
    box.appendChild(t);

    // Adiciona a animação de entrada e remove o aviso automaticamente.
    requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => {
      t.classList.remove('in');
      setTimeout(() => t.remove(), 300);
    }, 3200);
  }

  // ---------- Animação ao rolar ----------
  function revelar(raiz = document) {
    const itens = raiz.querySelectorAll('.reveal:not(.in)');

    // Alternativa para navegadores que não oferecem IntersectionObserver(api de navegador). 
    // Dispara transições ou efeitos visuais quando uma seção aparece. 
    // Ele evita cálculos manuais pesados na thread principal durante a rolagem da página
    if (!('IntersectionObserver' in window)) {
      itens.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    itens.forEach((i, idx) => {
      i.style.transitionDelay = Math.min(idx % 6, 5) * 70 + 'ms';
      io.observe(i);
    });
  }

  // Brilho que acompanha o mouse nos cards
  function brilhoNoMouse(card) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      // As variáveis CSS --mx e --my movem o brilho dentro do card.
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  }

  // ---------- Interesses salvos por usuário ----------
  // Cada usuário recebe uma chave própria de favoritos no localStorage.
  const chaveInteresse = () => 'akva_interesses_' + (Auth.usuarioAtual()?.usuario || 'anon');
  const interesses = () => {
    try { return JSON.parse(localStorage.getItem(chaveInteresse())) || []; }
    catch { return []; }
  };
  function alternarInteresse(id) {
    const lista = interesses();
    const i = lista.indexOf(id);

    // Remove o curso já salvo ou adiciona um novo curso à lista.
    if (i >= 0) lista.splice(i, 1); else lista.push(id);
    localStorage.setItem(chaveInteresse(), JSON.stringify(lista));
    return i < 0; // true = adicionado
  }

  return { fmtData, status, progressoInscricao, montarMenu, toast, revelar, brilhoNoMouse, interesses, alternarInteresse };
})();
