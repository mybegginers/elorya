# Site Stephanie Attamah: guia rápido

## Arquivos
- `index.html`: design e formulário (você não precisa mexer).
- `conteudo.js`: TODOS os textos, valores, experiências, depoimentos, links.
- `fotos/`: suas fotos, com os nomes `inicio.jpg` (página inicial) e `jaleco.jpg` (seção Sobre mim; para trocar, altere `fotos.sobre` no conteudo.js) (jaleco).

## Ver o site
Abra o `index.html` no navegador. As fotos e o formulário só funcionam completos depois de publicar.

## Publicar (Vercel)
O site é estático: não precisa de configuração nem de build. Na Vercel, importe o repositório do GitHub com estes arquivos e deixe tudo no padrão (Framework: Other, sem comando de build, sem pasta de saída). Cada edição enviada ao GitHub publica de novo sozinha, em cerca de 1 minuto.

## Receber os formulários (chegam no seu e-mail)
Cada inscrição da lista de espera chega em **stephanieattamah@gmail.com** como uma tabela organizada (um campo por linha, na ordem do formulário). O assunto vem assim: "Lista de espera Elorya | Pharma Career | Nome da pessoa". Ao tocar em "Responder", você responde direto para a pessoa.
**Ativação (só uma vez, depois de publicar):** faça um envio de teste pelo site. Chegará um e-mail do FormSubmit com um botão "Activate Form". Toque nele. A partir daí tudo chega normalmente. Olhe também o spam na primeira vez.
Segurança: depois de ativar, o FormSubmit manda um e-mail com um endereço aleatório. Se quiser esconder seu e-mail do código do site, troque o valor de `email` em `conteudo.js` por esse endereço.
Não há cópia dos envios no painel da hospedagem: guarde os e-mails recebidos.

## Editar pelo celular
- Mais simples: GitHub (grátis). Suba a pasta num repositório, conecte à Vercel (publica a cada edição) e edite `conteudo.js` pelo site github.com no navegador do celular (ícone de lápis).
- Para trocar fotos: no GitHub, abra `fotos` > Add file > Upload, com o mesmo nome do arquivo.

## O que você precisa preencher em conteudo.js
- `contato`: LinkedIn, Instagram e e-mail. O site não exibe WhatsApp (as pessoas entram em contato pelo formulário).
- `trajetoria`: descrição opcional de cada empresa e lista de competências. O site não exibe períodos, de propósito.
- Valores: `preco` em cada modalidade (hoje R$ 80 e R$ 135).
- Depoimentos: copie o modelo comentado em `depoimentos.itens`, preencha e coloque a foto em `fotos/depoimentos/` (campo `foto`, opcional) e troque `autorizado: false` por `true` só depois da autorização por escrito. A seção de depoimentos está oculta por enquanto (com o menu). Para mostrar de novo, mude `mostrar: false` para `mostrar: true` em `depoimentos`.
- Confirme a frase `nota` do Pharma Career, que diferencia sua experiência prática da orientação de carreira.

## Atenção
- Não usei logotipos de empresas, só nomes em texto.
- Depois de publicar, faça um envio de teste e confirme que o e-mail chegou.
- Se mudar as opções de modalidade, edite também o `<select>` no `index.html`.

## Logo e símbolos (pasta `logo/`)
- `capsula.svg`: logo no topo do site. `capsula-claro.svg`: versão para fundo escuro (rodapé).
- `favicon.svg`: ícone da aba do navegador.
- `sol.svg` e `sol-faixa.svg`: sol nascente (faixa caramelo). `mulher.svg`: ilustração da seção "Conecte-se comigo".
Para trocar, substitua o arquivo mantendo o mesmo nome.

## Observação sobre arquivos (versão sem pastas)
Nesta versão todas as imagens ficam na raiz do repositório, junto de `index.html` (sem as pastas `fotos` e `logo`). Para trocar uma foto, envie o novo arquivo com o mesmo nome: `inicio.jpg`, `jaleco.jpg` e `sobre.jpeg`. Os símbolos são `capsula.svg`, `capsula-claro.svg`, `favicon.svg`, `sol.svg`, `sol-faixa.svg` e `mulher.svg`.
