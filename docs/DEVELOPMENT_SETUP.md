# MacroSim — Manual de Instalação e Configuração do Ambiente

**Documento:** DEVELOPMENT_SETUP.md  
**Plataforma de referência:** Windows 10/11 64 bits  
**Versão do documento:** 1.0

## 1. Objetivo

Este documento descreve como preparar um computador para
desenvolver o MacroSim.

O objetivo é manter os ambientes de desenvolvimento
consistentes entre diferentes computadores.

As instruções deverão ser atualizadas sempre que houver
mudanças relevantes nas tecnologias ou ferramentas adotadas.

## 2. Tecnologias e versões adotadas

| Componente | Versão ou padrão |
|---|---|
| Sistema operacional | Windows 10/11 64 bits |
| Editor | Visual Studio Code Stable |
| Runtime JavaScript | Node.js 26 LTS |
| Gerenciador de pacotes | npm |
| Linguagem | TypeScript |
| Interface | React |
| Build | Vite |
| Testes | Vitest |
| Controle de versão | Git for Windows |
| Assistente de programação | Cline para VS Code |

O Node.js deverá ser instalado pela linha LTS, nunca pela
linha Current, Alpha ou outras versões experimentais.

A versão principal adotada pelo projeto é Node.js 26.

O npm utilizado será aquele distribuído com a instalação
do Node.js. Não instalar versões globais alternativas
sem necessidade documentada.

## 3. Programas necessários

### 3.1. Git for Windows

Download:

https://git-scm.com/download/win

Instalar utilizando as opções padrão recomendadas.

O Git deverá estar disponível no PowerShell e no terminal
integrado do VS Code.

Verificação:

    git --version

### 3.2. Node.js

Download:

https://nodejs.org/en/download/

Selecionar:

- Windows;
- Arquitetura x64;
- Instalador MSI;
- Linha LTS 26.x.

Utilizar as opções padrão do instalador.

O npm será instalado automaticamente.

Verificação:

    node --version
    npm --version

O comando node --version deverá indicar uma versão 26.x.

### 3.3. Visual Studio Code

Download:

https://code.visualstudio.com/

Instalar a versão Stable.

Preferir a instalação User Installer, quando apropriado.

Recomenda-se habilitar durante a instalação as opções
de integração com o menu de contexto do Windows e a
inclusão do comando code no PATH.

Verificação:

    code --version

### 3.4. Extensão Cline

No VS Code:

1. Abrir Extensions com Ctrl+Shift+X.
2. Pesquisar Cline.
3. Instalar a extensão oficial.
4. Abrir a extensão e configurar o provedor de modelos.
5. Configurar as credenciais de acesso individualmente
   em cada computador.

As credenciais e chaves de API não deverão ser armazenadas
no repositório Git.

A configuração de acesso ao provedor poderá variar
entre computadores.

## 4. Configuração inicial do Git

Configurar a identidade utilizada nos commits:

    git config --global user.name "Seu nome"
    git config --global user.email "seu-email"

Consultar as configurações:

    git config --global --list

A identidade deverá ser consistente com a conta utilizada
no GitHub.

A autenticação com o GitHub deverá ser configurada
individualmente em cada computador.

## 5. Organização dos arquivos

O projeto será mantido em uma pasta sincronizada pelo
OneDrive.

Localização de referência atualmente utilizada:

    D:\João\OneDrive\Documentos\Projs\MacroSim

O repositório Git local ficará dentro dessa pasta.

O repositório remoto será mantido no GitHub.

O fluxo de trabalho será:

1. Trabalhar nos arquivos da pasta do OneDrive.
2. Registrar alterações com commits Git.
3. Enviar commits ao GitHub com push.
4. Em outro computador, aguardar a sincronização
   do OneDrive antes de trabalhar.
5. Atualizar o repositório Git conforme necessário.

### Cuidados com a sincronização

- Não trabalhar simultaneamente na mesma cópia do projeto
  em dois computadores.
- Aguardar a conclusão da sincronização do OneDrive
  antes de alternar de computador.
- Não abrir o projeto enquanto houver conflitos
  de sincronização pendentes.
- Não editar manualmente arquivos internos da pasta .git.
- Não considerar a sincronização do OneDrive como
  substituta dos commits e pushes do Git.

Arquivos gerados, como node_modules e dist, não fazem
parte do controle de versões Git.

node_modules poderá ser reconstruído a qualquer momento
a partir do package-lock.json.

## 6. Dependências do projeto

As dependências da aplicação serão declaradas em:

    package.json

As versões exatas instaladas serão registradas em:

    package-lock.json

Ao preparar um computador novo, utilizar:

    npm ci

O comando npm ci instala as dependências conforme
o package-lock.json, sem recalcular livremente as versões.

Não utilizar npm install como procedimento normal
de preparação de um ambiente já configurado.

Quando uma dependência precisar ser adicionada ou atualizada,
a alteração deverá ser feita deliberadamente, revisada
e registrada no Git.

Não instalar globalmente ferramentas que já estejam
declaradas como dependências do projeto.

## 7. Preparação de um computador novo

### Passo 1 — Instalar ferramentas

Instalar:

- Git for Windows;
- Node.js 26 LTS;
- Visual Studio Code Stable;
- Extensão Cline.

### Passo 2 — Configurar Git

Executar:

    git config --global user.name "Seu nome"
    git config --global user.email "seu-email"

### Passo 3 — Obter os arquivos do projeto

Se a pasta do projeto já estiver sincronizada pelo OneDrive,
aguardar a sincronização completa.

Se o projeto ainda não existir no computador, obter
o repositório do GitHub no diretório desejado.

Não criar um segundo repositório Git dentro de uma cópia
que já contenha a pasta .git.

### Passo 4 — Abrir o projeto

No PowerShell:

    cd "D:\João\OneDrive\Documentos\Projs\MacroSim"
    code .

### Passo 5 — Instalar dependências

Quando o package.json e o package-lock.json estiverem
disponíveis:

    npm ci

### Passo 6 — Verificar o ambiente

Executar:

    node --version
    npm --version
    git --version

Depois, executar os testes e a compilação definidos
no package.json.

Os comandos específicos serão documentados quando
a infraestrutura da aplicação estiver implementada.

## 8. Procedimentos habituais de desenvolvimento

Antes de começar a trabalhar:

    git status
    git pull

Após realizar alterações:

    git diff
    git status

Depois de revisar e validar as alterações:

    git add .
    git commit -m "descrição da alteração"
    git push

O conteúdo do commit deverá representar uma alteração
coerente e identificável.

Evitar commits que misturem funcionalidades independentes.

## 9. Extensões do VS Code

As extensões recomendadas serão registradas posteriormente
em .vscode/extensions.json.

A lista deverá conter apenas extensões relevantes
para o desenvolvimento do MacroSim.

A extensão Cline deverá ser instalada separadamente
e suas credenciais configuradas localmente.

## 10. Segurança e credenciais

Nunca incluir no Git:

- Chaves de API;
- Senhas;
- Tokens de autenticação;
- Credenciais de provedores;
- Arquivos de configuração contendo segredos.

Segredos deverão permanecer em configurações locais
ou em arquivos explicitamente excluídos pelo .gitignore.

## 11. Atualização deste manual

Este documento deverá ser atualizado quando houver
mudanças em:

- Versão principal do Node.js;
- Ferramentas de desenvolvimento;
- Frameworks e bibliotecas fundamentais;
- Procedimentos de instalação;
- Configuração de testes e build;
- Organização do ambiente.

Mudanças que afetem a arquitetura ou as tecnologias
principais também deverão ser registradas em DECISIONS.md.

## 12. Referências oficiais

Node.js:
https://nodejs.org/

Vite:
https://vite.dev/guide/

React:
https://react.dev/

TypeScript:
https://www.typescriptlang.org/docs/

Vitest:
https://vitest.dev/

Visual Studio Code:
https://code.visualstudio.com/docs/

Git:
https://git-scm.com/doc

Cline:
https://docs.cline.bot/
