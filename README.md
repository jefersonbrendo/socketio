# Chat em Tempo Real com Socket.IO

Aplicação de chat em tempo real utilizando Node.js, Express e Socket.IO.

## Funcionalidades

- Mensagens em tempo real entre múltiplos usuários
- Notificação de entrada e saída de usuários
- Indicador "está digitando..."
- Contador de usuários online
- Horário em cada mensagem
- Picker de emojis
- Tema dark/light

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior

## Como rodar

**1. Clone o repositório**
```bash
git clone https://github.com/jefersonbrendo/socketio.git
cd socketio
```

**2. Instale as dependências**
```bash
npm install
```

**3. Inicie o servidor**
```bash
node server.js
```

**4. Acesse no navegador**
```
http://localhost:3000
```

Para testar com múltiplos usuários, abra várias abas no mesmo endereço.

## Estrutura do projeto

```
socketio/
├── server.js        # Servidor Express + Socket.IO
├── package.json
└── public/
    ├── index.html   # Interface do chat
    ├── style.css    # Estilos (dark/light theme)
    └── script.js    # Lógica do cliente
```

## Eventos Socket.IO

| Evento | Direção | Descrição |
|---|---|---|
| `user joined` | Cliente → Servidor | Usuário entrou no chat |
| `chat message` | Cliente → Servidor | Envio de mensagem |
| `typing` / `stop typing` | Cliente → Servidor | Controle do indicador de digitação |
| `chat message` | Servidor → Clientes | Nova mensagem recebida |
| `user joined` / `user left` | Servidor → Clientes | Notificações de entrada/saída |
| `update count` | Servidor → Clientes | Atualização do contador online |
| `typing` / `stop typing` | Servidor → Clientes | Indicador de digitação |
