# Buscador de Perfis do GitHub com React + Tailwind

Atividade de React consumindo uma API pública (API do GitHub) com `fetch`, `async/await` e `useEffect`.

## Como rodar

```bash
npm install
npm run dev
```

## O que tem no projeto

- **Parte 1 - async/await:** a função `buscarUsuario` em `src/App.jsx` é assíncrona e é chamada dentro de um `useEffect` para carregar o perfil `octocat` quando a página abre.
- **Parte 2 - Buscador:** formulário com `useState`. Enquanto busca, aparece um spinner com "Buscando...". Se a conexão falhar, aparece uma mensagem de erro. Se der certo, os dados aparecem num card (`src/CardUsuario.jsx`) com foto, nome, bio, repositórios, seguidores e link do perfil. A busca pelo botão chama a função no `submit` do formulário, e não no `useEffect`.
- **Parte 3 - Não encontrado:** se a API responder 404, aparece uma tela amigável com o botão "Limpar", que reseta a busca.

## Parte 4 - Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API?**

Uma chamada de API é um efeito colateral: acontece fora do React e não faz parte do cálculo do que vai aparecer na tela. Se ela ficasse direto no corpo do componente, rodaria a cada renderização, e como a resposta altera um estado (que causa outra renderização), viraria um loop infinito de requisições. O `useEffect` roda **depois** da renderização, e com o array de dependências `[]` roda só uma vez, quando o componente aparece. Quando a busca depende de um clique ou de um submit, a chamada fica na função do evento, e o `useEffect` serve para o que precisa acontecer sozinho, como carregar os dados iniciais.

**Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?**

O `fetch` só rejeita a Promise quando a requisição nem chega a ser concluída (sem internet, servidor fora do ar, DNS). O `try/catch` pega esse **erro de rede** e deixa mostrarmos uma mensagem em vez de quebrar a tela. Já erros HTTP, como 404 e 500, o `fetch` considera uma resposta válida e não lança erro. Por isso checamos `resposta.ok` (que é `true` só para status 200 a 299): se for `false`, lançamos um `Error` com `throw`, que cai no mesmo `catch`. Assim tratamos os dois tipos de falha. No caso do 404, checamos o status antes para mostrar a tela de "usuário não encontrado" em vez do erro genérico.
