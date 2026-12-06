---
title: Software de Controle de Acesso Predial
category: Software desktop
summary: Sistema de cadastro em que o morador precisa de autenticação facial e biométrica para liberar o acesso ao prédio.
order: 5
tags: [C#, MySQL, Visão computacional, Biometria]
cover: ../../assets/projects/acessoMock.png
coverNote: Recriação ilustrativa da interface, com dados fictícios. A captura original está na galeria.
coverAlt: Software de controle de acesso com câmera detectando o rosto, cadastro de morador com digital e face, lista de moradores e eventos de acesso liberado e negado.
gallery:
  - src: ../../assets/projects/entradaPredial.png
    alt: "Versão original: Tela do software em C# com detecção de rosto pela câmera, cadastro de morador e botões de identificação por digital e por face."
legacy: projeto3
---

Software desenvolvido como alternativa para controle de acesso predial: um sistema de cadastro em que o usuário precisa de **autenticação facial** e **biométrica** para liberar a entrada.

## Tecnologia

Além de sensores de precisão para a leitura biométrica, o projeto usa **reconhecimento facial** com técnicas de aprendizado de máquina para garantir a segurança dos edifícios que têm o sistema instalado. A aplicação é feita em **C#**, com os cadastros em **MySQL** e comunicação serial com o hardware.
