/* ============================================================
   AKVA - Dados dos cursos
   Edite aqui para alterar textos, datas, carga horária etc.
   Formato das datas: AAAA-MM-DD
   ============================================================ */

const ICONES = {
  // Cada chave corresponde ao id do curso e contém um ícone SVG.
  ti: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
  ar: '<svg viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/><line x1="19.1" y1="4.9" x2="4.9" y2="19.1"/><polyline points="9 4 12 7 15 4"/><polyline points="9 20 12 17 15 20"/></svg>',
  eletrica: '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  mecanica: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  automacao: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>'
};

// Lista principal dos cursos. Alterar este array atualiza cards e detalhes.
const CURSOS = [
  {
    id: 'ti',
    nome: 'Tecnologia da Informação',
    curto: 'TI',
    cor: '#7c5cff',
    icone: ICONES.ti,
    resumo: 'Programação, desenvolvimento web, banco de dados, redes e segurança da informação.',
    nivel: 'Iniciante ao avançado',
    formato: '100% online',
    cargaHoraria: 120,
    duracao: '16 semanas',
    inscricaoInicio: '2026-11-01',
    inscricaoFim: '2027-01-15',
    inicio: '2027-02-01',
    vagas: 120,
    publico: 'Quem quer entrar na área de tecnologia ou migrar de carreira, sem exigir experiência prévia.',
    requisitos: ['Computador com internet', 'Noções básicas de uso do computador'],
    aprendera: ['Criar sites e sistemas do zero', 'Consultar e modelar bancos de dados', 'Entender redes e proteger informações'],
    modulos: [
      { titulo: 'Lógica de programação', topicos: ['Variáveis e tipos de dados', 'Condicionais e laços', 'Funções e boas práticas'] },
      { titulo: 'Desenvolvimento web', topicos: ['HTML e CSS responsivo', 'JavaScript no navegador', 'Versionamento com Git'] },
      { titulo: 'Banco de dados', topicos: ['Modelagem de dados', 'SQL: consultas e relacionamentos', 'Integração com aplicações'] },
      { titulo: 'Redes de computadores', topicos: ['Modelo OSI e TCP/IP', 'Endereçamento IP e sub-redes', 'Wi-Fi, roteadores e switches'] },
      { titulo: 'Segurança da informação', topicos: ['Senhas e autenticação', 'Criptografia básica', 'Boas práticas e LGPD'] },
      { titulo: 'Projeto final', topicos: ['Aplicação completa em equipe', 'Apresentação e feedback'] }
    ]
  },
  {
    id: 'ar',
    nome: 'Ar-condicionado',
    curto: 'Ar',
    cor: '#22d3ee',
    icone: ICONES.ar,
    resumo: 'Instalação, manutenção e funcionamento dos principais sistemas de climatização.',
    nivel: 'Iniciante ao avançado',
    formato: '100% online',
    cargaHoraria: 80,
    duracao: '10 semanas',
    inscricaoInicio: '2026-11-10',
    inscricaoFim: '2026-12-30',
    inicio: '2027-01-18',
    vagas: 80,
    publico: 'Interessados em atuar com climatização residencial e comercial ou ampliar serviços de manutenção.',
    requisitos: ['Ensino fundamental completo', 'Interesse em prática técnica'],
    aprendera: ['Instalar equipamentos split com segurança', 'Diagnosticar falhas comuns', 'Planejar manutenção preventiva'],
    modulos: [
      { titulo: 'Fundamentos de refrigeração', topicos: ['Ciclo de refrigeração', 'Pressão, temperatura e gases', 'Conceitos de conforto térmico'] },
      { titulo: 'Componentes do sistema', topicos: ['Compressor e condensador', 'Evaporador e válvula de expansão', 'Placas e sensores'] },
      { titulo: 'Instalação de split', topicos: ['Dimensionamento (BTUs)', 'Tubulação, vácuo e drenagem', 'Testes de funcionamento'] },
      { titulo: 'Manutenção', topicos: ['Limpeza e preventiva', 'Carga de gás', 'Manutenção corretiva'] },
      { titulo: 'Diagnóstico de falhas', topicos: ['Códigos de erro', 'Medições com manômetro e multímetro', 'Estudos de caso'] },
      { titulo: 'Segurança e normas', topicos: ['EPIs e trabalho em altura', 'Noções de NR-10 e NR-35', 'Descarte correto de gases'] }
    ]
  },
  {
    id: 'eletrica',
    nome: 'Elétrica',
    curto: 'Elétrica',
    cor: '#fbbf24',
    icone: ICONES.eletrica,
    resumo: 'Instalações elétricas, leitura de projetos e boas práticas de segurança no trabalho.',
    nivel: 'Iniciante ao avançado',
    formato: '100% online',
    cargaHoraria: 100,
    duracao: '12 semanas',
    inscricaoInicio: '2026-11-01',
    inscricaoFim: '2026-12-10',
    inicio: '2027-01-11',
    vagas: 100,
    publico: 'Quem deseja trabalhar com instalações residenciais e prediais ou entender melhor a rede elétrica.',
    requisitos: ['Ensino fundamental completo', 'Noções básicas de matemática'],
    aprendera: ['Montar e ler projetos elétricos', 'Dimensionar proteção e cabeamento', 'Trabalhar seguindo normas de segurança'],
    modulos: [
      { titulo: 'Eletricidade básica', topicos: ['Tensão, corrente e resistência', 'Lei de Ohm e potência', 'Circuitos série e paralelo'] },
      { titulo: 'Instalações residenciais', topicos: ['Pontos de luz e tomadas', 'Dimensionamento de condutores', 'Eletrodutos e passagem'] },
      { titulo: 'Leitura de projetos', topicos: ['Simbologia elétrica', 'Diagramas unifilares', 'Quadro de cargas'] },
      { titulo: 'Quadros e proteção', topicos: ['Disjuntores e DR', 'Aterramento', 'Proteção contra surtos'] },
      { titulo: 'Segurança no trabalho', topicos: ['NR-10 na prática', 'EPIs e bloqueio de energia', 'Primeiros socorros'] },
      { titulo: 'Medições e manutenção', topicos: ['Uso do multímetro', 'Localização de falhas', 'Manutenção preventiva'] }
    ]
  },
  {
    id: 'mecanica',
    nome: 'Mecânica',
    curto: 'Mecânica',
    cor: '#fb923c',
    icone: ICONES.mecanica,
    resumo: 'Conceitos de mecânica, ferramentas, manutenção e funcionamento de máquinas e equipamentos.',
    nivel: 'Iniciante ao avançado',
    formato: '100% online',
    cargaHoraria: 90,
    duracao: '12 semanas',
    inscricaoInicio: '2026-12-01',
    inscricaoFim: '2027-01-31',
    inicio: '2027-02-15',
    vagas: 60,
    publico: 'Interessados em manutenção industrial, oficinas e operação de máquinas e equipamentos.',
    requisitos: ['Ensino fundamental completo', 'Curiosidade sobre como as máquinas funcionam'],
    aprendera: ['Usar ferramentas e instrumentos de medição', 'Entender elementos de máquinas', 'Executar rotinas de manutenção'],
    modulos: [
      { titulo: 'Fundamentos e metrologia', topicos: ['Unidades e conversões', 'Paquímetro e micrômetro', 'Tolerâncias'] },
      { titulo: 'Ferramentas e instrumentos', topicos: ['Ferramentas manuais e elétricas', 'Uso correto e conservação', 'Ajustes e torques'] },
      { titulo: 'Elementos de máquinas', topicos: ['Rolamentos e mancais', 'Engrenagens e correias', 'Eixos e acoplamentos'] },
      { titulo: 'Lubrificação e manutenção', topicos: ['Tipos de lubrificantes', 'Manutenção preventiva e preditiva', 'Plano de manutenção'] },
      { titulo: 'Hidráulica e pneumática', topicos: ['Atuadores e válvulas', 'Leitura de esquemas', 'Falhas comuns'] },
      { titulo: 'Segurança e prática', topicos: ['EPIs e NR-12', 'Organização do posto de trabalho', 'Projeto prático'] }
    ]
  },
  {
    id: 'automacao',
    nome: 'Automação',
    curto: 'Automação',
    cor: '#34d399',
    icone: ICONES.automacao,
    resumo: 'Introdução à automação industrial, sensores, controladores e processos automatizados.',
    nivel: 'Iniciante ao avançado',
    formato: '100% online',
    cargaHoraria: 110,
    duracao: '14 semanas',
    inscricaoInicio: '2026-10-20',
    inscricaoFim: '2026-11-25',
    inicio: '2026-12-07',
    vagas: 90,
    publico: 'Quem quer atuar na indústria 4.0, com controle de processos, sensores e programação de CLPs.',
    requisitos: ['Noções básicas de eletricidade ou lógica', 'Computador com internet'],
    aprendera: ['Programar CLP em Ladder', 'Integrar sensores e atuadores', 'Montar e simular processos automatizados'],
    modulos: [
      { titulo: 'Introdução à automação', topicos: ['Conceitos e histórico', 'Arquitetura de sistemas automatizados', 'Indústria 4.0'] },
      { titulo: 'Sensores e atuadores', topicos: ['Sensores indutivos, capacitivos e ópticos', 'Motores, válvulas e cilindros', 'Sinais analógicos e digitais'] },
      { titulo: 'CLP e linguagem Ladder', topicos: ['Entradas e saídas', 'Lógica Ladder', 'Temporizadores e contadores'] },
      { titulo: 'Redes e IHM', topicos: ['Protocolos industriais', 'Interface homem-máquina', 'Supervisório básico'] },
      { titulo: 'Acionamentos', topicos: ['Contatores e relés', 'Inversores de frequência', 'Partida de motores'] },
      { titulo: 'Projeto de processo', topicos: ['Levantamento de requisitos', 'Programação e simulação', 'Apresentação final'] }
    ]
  }
];


// =-=-=-==-=-==-=-==-=-==-=-==-=-==-==-=-==-=-==-=-==-=-==-=-==-==-=-==-=-==-=-==-=-==-=-==-==-=-==-=-==-=-==-=-==-=-=
// Para adicionar um curso, copie um objeto, mude o `id` e crie o ícone em `ICONES`.
//  A situação das inscrições (abertas, em breve ou encerradas) é calculada sozinha pelas datas.