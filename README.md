# AKVA | Plataforma de ensino online

Site interativo e responsivo para apresentação de cursos online, desenvolvido com **HTML, CSS e JavaScript puro** (sem frameworks e sem dependências). O visitante cria uma conta, conhece as áreas de ensino, compara os cursos e escolhe o que combina com ele.
Não precisa instalar nada nem rodar servidor.

## Páginas

| Página | Arquivo | O que faz |
| --- | --- | --- |
| Login e cadastro | `login.html` | Entrada no site com usuário e senha |
| Cursos | `cursos.html` | Apresenta todos os cursos com descrição breve |
| Detalhes e escolha | `detalhes.html` | Mostra os detalhes de cada curso e ajuda a escolher |
| Início | `index.html` | Apenas redireciona para a página de cursos |

## Principais funcionalidades

### Página de cursos
- Cards com os 5 cursos: Tecnologia da Informação, Ar-condicionado, Elétrica, Mecânica e Automação.
- **Ícone e cor próprios para cada área** (`</>` para TI, floco de neve para ar-condicionado, raio para elétrica, engrenagem para mecânica e chip para automação).
- **Busca em tempo real** por nome de curso ou assunto das matérias (ignora acentos: "eletrica" encontra "Elétrica").
- **Filtros** por situação: todos, inscrições abertas ou em breve.
- Selo de situação calculado automaticamente pela data de hoje.
- Brilho que acompanha o mouse nos cards e animações ao rolar a página.

### Página de detalhes (guia de escolha)
- Abas para trocar de curso, com navegação pelas setas do teclado.
- Para cada curso: **carga horária, duração, vagas, início das aulas e período de inscrição**.
- Barra de progresso do período de inscrição e aviso de quantos dias faltam para encerrar.
- **Matérias em módulos expansíveis**, com os tópicos de cada um.
- Informações de **para quem é**, **o que você vai aprender** e **requisitos**.
- **Ajuda para escolher**: o usuário indica o que mais combina com ele e o site destaca os cursos indicados.
- Botão **"Tenho interesse"** que salva os cursos favoritos de cada usuário.
- **Tabela comparativa** de todos os cursos; clicar em uma linha abre os detalhes completos.

### Login com localStorage
- Cadastro e login com usuário e senha.
- Contas salvas no `localStorage` do navegador.
- Senha guardada com **salt e hash SHA-256**, nunca em texto puro.
- Opção "Manter conectado neste dispositivo" (sessão no `localStorage` ou no `sessionStorage`).
- **Bloqueio de 30 segundos** após 5 tentativas erradas.
- Medidor de força da senha e botão para mostrar ou ocultar a senha.
- Páginas de cursos e detalhes protegidas: quem não está logado volta ao login e, depois de entrar, retorna à página que queria.
- Redirecionamento seguro (só aceita páginas internas do próprio site).

## Diferenciais

- **Design moderno**: tema escuro com gradientes, efeito de vidro (blur) no menu, fundo animado e tipografia Inter + Space Grotesk.
- **Responsivo de verdade**: grade de cards que se adapta, menu hambúrguer no celular, tabela com rolagem lateral e abas deslizantes.
- **Interativo**: busca, filtros, abas, acordeões, favoritos, avisos (toasts) e animações de entrada.
- **Sem poluição visual**: informações organizadas em blocos com bastante espaço, uma ideia por seção.
- **Acessível**: navegação por teclado, foco visível, rótulos ARIA, contraste adequado e respeito à preferência de "reduzir movimento" do sistema.
- **Fácil de manter**: todo o conteúdo dos cursos fica em um único arquivo (`js/dados.js`). Alterar ali atualiza as duas páginas automaticamente.
- **Leve**: sem bibliotecas externas além das fontes do Google, funciona abrindo o arquivo direto no navegador.

## Estrutura do projeto

```
akva/
├── index.html        # redireciona para cursos.html
├── login.html        # login e cadastro
├── cursos.html       # página 1: todos os cursos
├── detalhes.html     # página 2: detalhes e escolha do curso
├── css/
│   └── style.css     # estilos (tema, componentes e responsivo)
└── js/
    ├── dados.js      # dados e ícones dos cursos (edite aqui)
    ├── auth.js       # cadastro, login, sessão e proteção das páginas
    └── app.js        # menu, datas, avisos, animações e favoritos
```

## Como editar os cursos

Abra `js/dados.js`. Cada curso é um objeto com estes campos principais:

```js
{
  id: 'ti',
  nome: 'Tecnologia da Informação',
  cor: '#7c5cff',
  resumo: 'Texto curto exibido no card.',
  cargaHoraria: 120,
  duracao: '16 semanas',
  inscricaoInicio: '2026-11-01',   // AAAA-MM-DD
  inscricaoFim: '2027-01-15',
  inicio: '2027-02-01',
  vagas: 120,
  modulos: [{ titulo: '...', topicos: ['...', '...'] }]
}
```

=-=-=-=
Para adicionar um curso, copie um objeto, mude o `id` e crie o ícone em `ICONES`. A situação das inscrições (abertas, em breve ou encerradas) é calculada sozinha pelas datas.
=-=-==-=-

## Limitações

O login usa `localStorage`, então funciona **apenas no navegador do próprio usuário** e serve para demonstração e prototipação. Em um site em produção, a autenticação precisa ser feita por um servidor com banco de dados.

## Tecnologias

HTML5 · CSS3 (variáveis, grid, flexbox, `color-mix`) · JavaScript ES6+ · Web Crypto API · localStorage
