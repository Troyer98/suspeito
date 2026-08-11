Crie um aplicativo web responsivo chamado **“Suspeito — Bloco de Investigação”**, pensado principalmente para uso em celulares durante uma partida do jogo de tabuleiro Suspeito.

## CONCEITO

O aplicativo substitui a tradicional folha de palpites do jogo físico.

Cada jogador acessa pelo navegador, sem criar conta, sem senha e sem qualquer cadastro.

Para entrar em uma partida, o jogador informa apenas:

* Nome do jogador
* ID/código da partida

Exemplo:

Nome: Marcelo
ID da partida: K7X92

O objetivo principal é permitir que cada jogador mantenha sua própria folha de investigação digital, marcando suspeitos, armas e locais que já foram descartados ou confirmados.

O aplicativo deve ter aparência de um **bloco de investigação policial**, misturando elementos de mistério/detetive com uma interface moderna e extremamente fácil de usar em celular.

---

# DIREÇÃO VISUAL

Criar uma identidade visual inspirada em:

* investigação policial;
* detetives clássicos;
* arquivos confidenciais;
* papel de investigação;
* máquina de escrever;
* pistas e anotações;
* quadro de investigação.

Porém, NÃO fazer uma interface pesada ou antiga.

A experiência deve parecer um aplicativo moderno com uma camada visual de investigação.

Usar:

* fundo creme/papel;
* preto/grafite;
* vermelho escuro como cor de destaque;
* detalhes em amarelo envelhecido;
* pequenas texturas de papel;
* ícones de lupa, evidência, impressão digital, arquivo etc.

A interface deve ser limpa, elegante e divertida.

Evitar excesso de elementos decorativos.

---

# TELAS

Criar as seguintes telas totalmente navegáveis:

## 1. TELA INICIAL

Logo/título:

🕵️ SUSPEITO

Subtítulo:

BLOCO DE INVESTIGAÇÃO

Texto:

“Transforme sua folha de palpites em uma investigação digital.”

Botões:

[ CRIAR PARTIDA ]

[ ENTRAR NA PARTIDA ]

Também apresentar uma pequena explicação:

“Sem cadastro. Entre apenas com seu nome e o código da partida.”

---

# 2. CRIAR PARTIDA

Tela:

“Nova investigação”

Campo:

Nome do jogador

Placeholder:

“Digite seu nome”

Botão:

[ CRIAR PARTIDA ]

Após clicar, gerar um código fictício para o protótipo, por exemplo:

K7X92

Mostrar:

“PARTIDA CRIADA”

“Compartilhe este código com os outros jogadores.”

Código em destaque:

K7X92

Botão:

[ COPIAR CÓDIGO ]

Botão:

[ ENTRAR NA PARTIDA ]

---

# 3. ENTRAR NA PARTIDA

Título:

“Entrar na investigação”

Campos:

Nome do jogador

Código da partida

Botão:

[ ENTRAR ]

Texto:

“Não é necessário criar uma conta.”

Criar validação visual simples.

Exemplo:

Nome: Marcelo
Código: K7X92

---

# 4. SALA DA PARTIDA

Após entrar, mostrar a sala da partida.

Header:

🕵️ SUSPEITO

Código:

K7X92

Mostrar:

“Jogadores na investigação”

Lista:

🟢 Marcelo
🟢 Ana
🟢 João
🟢 Pedro

Botão:

[ ABRIR MINHA FOLHA ]

Também mostrar:

“Você está jogando como Marcelo.”

Criar uma área de informações da partida:

* Código da partida
* Jogadores
* Status: Em andamento

---

# 5. MINHA FOLHA DE INVESTIGAÇÃO

Essa é a principal tela do aplicativo.

Ela deve reproduzir digitalmente a lógica da folha de palpites.

No topo:

🕵️ MINHA INVESTIGAÇÃO

Marcelo

Partida K7X92

Criar três seções claramente separadas:

## SUSPEITOS

Exemplo de dados:

* Sr. Verde
* Sr. Branco
* Srta. Rosa
* Coronel Mostarda
* Professor Black
* Dona Branca
* Dona Violeta

## ARMAS

Exemplo:

* Candelabro
* Revólver
* Corda
* Faca
* Cano
* Chave inglesa
* Taco

## LOCAIS

Exemplo:

* Cozinha
* Sala de estar
* Biblioteca
* Sala de jantar
* Escritório
* Salão
* Jardim
* Hall
* Banheiro
* Garagem

IMPORTANTE:

Não assumir que esses nomes representam necessariamente todos os elementos da versão física. Estruturar a interface de forma que posteriormente seja possível alterar a lista de suspeitos, armas e locais.

---

# SISTEMA DE MARCAÇÃO

Cada item da folha deve ser clicável.

Ao tocar em um item, abrir uma pequena seleção de status:

⬜ Não marcado

❌ Não é

✅ Tenho esta carta

❓ Possibilidade

O estado escolhido deve aparecer visualmente no item.

Exemplo:

❌ Sr. Verde

✅ Sr. Branco

❓ Srta. Rosa

⬜ Coronel Mostarda

Permitir alterar o estado tocando novamente.

Criar uma interação extremamente simples para uso durante uma partida.

---

# LEGENDA

Adicionar uma pequena legenda fixa ou acessível:

⬜ Não marcado

❌ Eliminado

✅ Minha carta

❓ Possibilidade

Usar os mesmos símbolos em toda a aplicação.

---

# FILTROS / VISUALIZAÇÃO

Adicionar no topo da folha pequenos filtros:

[ TODOS ]

[ SUSPEITOS ]

[ ARMAS ]

[ LOCAIS ]

E uma opção:

[ SOMENTE MARCADOS ]

Isso deve permitir encontrar rapidamente informações durante a partida.

---

# 6. REGISTRAR PALPITE

Criar uma tela/modal chamada:

“Registrar palpite”

Campos:

Suspeito
Arma
Local

Exemplo:

Suspeito:
Sr. Verde

Arma:
Candelabro

Local:
Biblioteca

Botão:

[ REGISTRAR PALPITE ]

Depois de registrado, mostrar no histórico:

### PALPITES RECENTES

#03

Sr. Verde + Candelabro + Biblioteca

“Registrado agora”

#02

Sr. Branco + Corda + Cozinha

“Há 5 min”

#01

Dona Rosa + Revólver + Escritório

“Há 12 min”

---

# 7. HISTÓRICO

Criar uma tela:

“Histórico da investigação”

Mostrar todos os palpites registrados pelo jogador.

Cada registro deve mostrar:

* número do palpite;
* suspeito;
* arma;
* local;
* horário;
* resultado, quando aplicável.

Adicionar botão:

[ + NOVO PALPITE ]

---

# 8. DETALHE DE UM ITEM

Ao tocar em um suspeito, arma ou local, permitir visualizar:

Nome

Categoria

Status atual

Histórico de alterações

Exemplo:

### SR. VERDE

Suspeito

Status:

❌ Eliminado

Última alteração:

17:42

Botões:

[ ALTERAR STATUS ]

[ FECHAR ]

---

# 9. CONFIGURAÇÕES DA PARTIDA

Criar menu acessível pelo ícone ⚙️.

Opções:

* Meu nome
* Código da partida
* Jogadores
* Limpar minhas marcações
* Sair da partida

Adicionar confirmação antes de limpar a folha:

“Tem certeza que deseja apagar todas as suas marcações?”

[ CANCELAR ]

[ APAGAR ]

---

# NAVEGAÇÃO MOBILE

Criar uma barra de navegação inferior fixa com:

🕵️ Minha folha

🔎 Palpites

📋 Histórico

⚙️ Configurações

A tela “Minha folha” deve ser a principal.

A navegação deve funcionar perfeitamente em telas pequenas.

---

# EXPERIÊNCIA DE USO

Priorizar velocidade.

Durante uma partida, o usuário precisa conseguir:

1. abrir o site;
2. informar nome;
3. informar código da partida;
4. entrar;
5. marcar uma carta;
6. voltar para a folha.

Tudo com o mínimo possível de cliques.

Os botões precisam ter tamanho adequado para toque em celular.

Evitar textos pequenos.

Evitar menus complexos.

---

# RESPONSIVIDADE

Mobile-first.

O aplicativo deve funcionar bem em:

* iPhone;
* Android;
* tablets;
* desktop.

No celular, utilizar layout vertical.

No desktop, aproveitar espaço adicional e apresentar a folha centralizada, podendo utilizar uma composição de “documento de investigação”.

---

# COMPONENTES

Criar componentes reutilizáveis para:

* Header;
* Bottom Navigation;
* Card;
* Modal;
* Input;
* Button;
* Item de investigação;
* Status Badge;
* Player;
* Palpite;
* Histórico;
* Toast/feedback.

---

# MICROINTERAÇÕES

Adicionar pequenas animações:

* toque em item;
* mudança de status;
* criação de partida;
* entrada na partida;
* registro de palpite;
* toast de confirmação.

Exemplo:

Ao marcar:

“✓ Investigação atualizada”

Ao registrar palpite:

“🔎 Palpite registrado”

---

# DADOS DO PROTÓTIPO

Como este é um protótipo, não é necessário implementar backend real.

Simular os dados usando estado local.

Utilizar:

Partida:

K7X92

Jogador atual:

Marcelo

Jogadores:

Marcelo
Ana
João
Pedro

Criar dados fictícios suficientes para demonstrar a aplicação funcionando.

As marcações devem permanecer enquanto o usuário navega entre as telas durante a sessão.

---

# IMPORTANTE SOBRE O PRODUTO

Não criar sistema de login.

Não criar cadastro.

Não criar senha.

Não criar recuperação de senha.

O acesso deve ser exclusivamente:

NOME + ID DA PARTIDA.

A experiência deve parecer uma ferramenta complementar ao jogo físico, e não um jogo eletrônico completo.

Não criar tabuleiro digital.

Não criar sistema de cartas digital.

Não revelar automaticamente a solução.

O foco desta primeira versão é substituir a folha física de palpites.

---

# ESTILO DA INTERFACE

Nome do produto:

SUSPEITO

Tagline:

“Todo mistério começa com uma pista.”

Criar uma experiência premium, elegante e divertida.

O resultado deve parecer um produto real pronto para ser usado em uma mesa de jogo.

Priorizar:

* excelente UX mobile;
* leitura rápida;
* interação por toque;
* visual de investigação;
* clareza;
* sensação de “caderno secreto de detetive”.

Criar todas as telas e deixar todas as ações principais navegáveis no protótipo.
