# 🍔 Bairro's Burger — Landing Page

Landing page desenvolvida para uma hamburgueria artesanal fictícia chamada **Bairro's Burger**.
O projeto apresenta um **cardápio interativo**, sistema simples de **seleção de pedidos**, cálculo automático de total e envio direto do pedido via **WhatsApp**.

O objetivo deste projeto é demonstrar uma solução **simples, rápida e funcional** para pequenos restaurantes que desejam receber pedidos online sem depender de aplicativos externos.

___

# 📌 Funcionalidades

* Cardápio digital interativo
* Adição e remoção de itens do pedido
* Cálculo automático do valor total
* Subtotal por item selecionado
* Integração direta com WhatsApp para envio do pedido
* Persistência do carrinho usando **LocalStorage**
* Layout responsivo para celular e desktop
* Interface simples e focada em conversão

___

# 🧠 Como funciona

O usuário pode navegar pelo cardápio e selecionar os itens desejados.
O sistema calcula automaticamente:

* quantidade de itens
* subtotal por produto
* valor total do pedido

Ao finalizar, o botão **"Pedir pelo WhatsApp"** gera automaticamente uma mensagem com todos os itens selecionados e abre uma conversa pronta para envio.

____

# 🗂 Estrutura do Projeto

```
bairro-burger
│
├── index.html
├── css
│   └── style.css
├── js
│   └── script.js
└── img
    └── sabor.png
```

____

# 🛠 Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* LocalStorage API
* Integração com WhatsApp API

___

# 📱 Integração com WhatsApp

O envio do pedido utiliza o seguinte formato:

```
https://wa.me/NUMERO?text=MENSAGEM
```

No código é necessário alterar a variável:

```
const WHATSAPP_NUMBER = "5511999999999";
```

Para o número real do estabelecimento.

____

# 🖼 Imagens

As imagens dos produtos utilizam **Unsplash**, garantindo fotos de alta qualidade para demonstração.

A imagem do hero está localizada em:

```
/img/sabor.png
```

Ela é usada como elemento visual decorativo no topo da página.

___

# 🎯 Objetivo do projeto

Este projeto foi desenvolvido com foco em:

* Portfólio de desenvolvimento web
* Demonstração de integração simples com WhatsApp
* Solução prática para pequenos restaurantes
* Landing page leve e rápida

____

# 🚀 Possíveis melhorias

* Sistema de categorias no cardápio
* Painel administrativo para alterar produtos
* Controle de estoque
* Integração com pagamentos online
* Versão multi-página com SEO otimizado
* Integração com Google Analytics

____

# 👨‍💻 Desenvolvedor

**Rodrigo Lucas**
Desenvolvedor Web

Projeto criado para fins educacionais e de portfólio.

___

# 📄 Licença

Este projeto é de uso livre para estudo e adaptação.
