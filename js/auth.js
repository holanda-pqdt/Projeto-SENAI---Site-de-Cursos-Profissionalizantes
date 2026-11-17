/* ============================================================
   AKVA - Autenticação com localStorage
   - Contas ficam em localStorage (chave akva_usuarios)
   - A senha NUNCA é guardada em texto puro: salvamos salt(senha igual != hash) + hash SHA-256
   - Sessão: localStorage (lembrar-me) ou sessionStorage
   Aviso: isto é um sistema de demonstração do lado do cliente.
   Para um site real, a autenticação precisa de um servidor.
   ============================================================ */

const Auth = (() => {
  // Nomes das chaves usadas pelo navegador para guardar dados.
  const K_USERS = 'akva_usuarios';
  const K_SESSAO = 'akva_sessao';
  const K_TENT = 'akva_tentativas';

  // Limite de erros antes de bloquear temporariamente o login.
  const MAX_TENT = 5;
  // 30 segundos de bloqueio após atingir o limite de tentativas.
  const BLOQUEIO_MS = 30000; 

  // Lê as contas salvas no localStorage e converte o texto JSON em objeto.
  const lerUsuarios = () => {
    try { return JSON.parse(localStorage.getItem(K_USERS)) || {}; }
    catch { return {}; }
  };

  // Converte o objeto de contas em JSON e o grava no navegador.
  const salvarUsuarios = (u) => localStorage.setItem(K_USERS, JSON.stringify(u));

  // Gera um valor aleatório ("salt") para tornar cada senha única.
  const novoSalt = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(12)))
      .map((b) => b.toString(16).padStart(2, '0')).join('');

  // Junta salt e senha e gera um resumo criptográfico SHA-256.
  async function hash(senha, salt) {
    const txt = salt + ':' + senha;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Plano B para contextos sem crypto.subtle usada em JavaScript para executar operações de segurança diretamente no navegador ou em ambientes compatíveis
    let h = 5381;
    for (const ch of txt) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0;
    return 'f' + h.toString(16);
  }

  async function cadastrar({ nome, usuario, senha }) {
    // Remove espaços extras e padroniza o nome de usuário em letras minúsculas.
    nome = (nome || '').trim();
    usuario = (usuario || '').trim().toLowerCase();

    // Validações feitas antes de criar a conta.
    if (nome.length < 2) throw new Error('Informe seu nome.');
    if (!/^[a-z0-9._-]{3,20}$/.test(usuario))
      throw new Error('Usuário: 3 a 20 caracteres (letras, números, ponto, hífen ou _).');
    if ((senha || '').length < 6) throw new Error('A senha precisa ter pelo menos 6 caracteres.');

    const usuarios = lerUsuarios();
    if (usuarios[usuario]) throw new Error('Esse usuário já existe. Escolha outro ou faça login.');

    // Cria o salt, calcula o hash e salva a conta sem guardar a senha original.
    const salt = novoSalt();
    usuarios[usuario] = { nome, salt, hash: await hash(senha, salt), criadoEm: Date.now() };
    salvarUsuarios(usuarios);
    return usuario;
  }

  // Recupera o número de tentativas e o horário em que o bloqueio termina.
  function lerTentativas() {
    try { return JSON.parse(localStorage.getItem(K_TENT)) || { n: 0, ate: 0 }; }
    catch { return { n: 0, ate: 0 }; }
  }

  async function entrar({ usuario, senha, lembrar }) {
    usuario = (usuario || '').trim().toLowerCase();
    if (!usuario || !senha) throw new Error('Preencha usuário e senha.');

    // Impede novas tentativas enquanto o bloqueio temporário estiver ativo.
    const t = lerTentativas();
    if (t.ate > Date.now()) {
      const s = Math.ceil((t.ate - Date.now()) / 1000);
      throw new Error(`Muitas tentativas. Aguarde ${s}s e tente de novo.`);
    }

    // Busca a conta e compara o hash da senha digitada com o hash salvo.
    const conta = lerUsuarios()[usuario];
    const ok = conta && (await hash(senha, conta.salt)) === conta.hash;

    if (!ok) {
      // Conta uma tentativa inválida e inicia o bloqueio ao alcançar o limite.
      t.n += 1;
      if (t.n >= MAX_TENT) { t.ate = Date.now() + BLOQUEIO_MS; t.n = 0; }
      localStorage.setItem(K_TENT, JSON.stringify(t));
      throw new Error('Usuário ou senha incorretos.');
    }

    // Remove tentativas anteriores e cria a sessão.
    localStorage.removeItem(K_TENT);
    const sessao = JSON.stringify({ usuario, nome: conta.nome });
    localStorage.removeItem(K_SESSAO);
    sessionStorage.removeItem(K_SESSAO);

    // localStorage mantém a sessão; sessionStorage termina ao fechar o navegador.
    (lembrar ? localStorage : sessionStorage).setItem(K_SESSAO, sessao);
    return { usuario, nome: conta.nome };
  }

  // Recupera os dados do usuário logado em qualquer uma das duas formas de sessão.
  function usuarioAtual() {
    try {
      return JSON.parse(sessionStorage.getItem(K_SESSAO) || localStorage.getItem(K_SESSAO));
    } catch { return null; }
  }

  // Encerra a sessão e envia o usuário de volta para a tela de login.
  function sair() {
    localStorage.removeItem(K_SESSAO);
    sessionStorage.removeItem(K_SESSAO);
    location.href = 'login.html';
  }

  // Só aceita páginas internas do próprio site (evita redirecionamento malicioso)
  function destinoSeguro(next) {
    return /^[a-z0-9_-]+\.html(\?[^\s]*)?$/i.test(next || '') ? next : 'cursos.html';
  }

  function exigirLogin() {
    if (usuarioAtual()) return true;
    // Guarda a página desejada para abrir novamente após o login.
    const atual = location.pathname.split('/').pop() + location.search;
    location.replace('login.html?next=' + encodeURIComponent(atual));
    return false;
  }

  return { cadastrar, entrar, sair, usuarioAtual, exigirLogin, destinoSeguro };
})();
