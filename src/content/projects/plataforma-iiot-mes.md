---
title: Plataforma IIoT/MES de Monitoramento Industrial
category: IoT Industrial · P&D
summary: Plataforma que desenvolvo de ponta a ponta no P&D da Infra Automação, do firmware que coleta dados na máquina às APIs, dashboards e interfaces do operador.
order: 1
tags: [ESP32, MQTT, Node.js, React, SQL, Docker]
cover: ../../assets/projects/plataformaIIoT.png
coverAlt: Diagrama do fluxo de dados da plataforma, da máquina ao coletor ESP32, passando pela mensageria MQTT, até a plataforma com OEE, produção, eficiência, alertas, dashboards e IHM.
---

Uma plataforma de **IIoT/MES** para monitorar máquinas industriais em tempo real e transformar o que acontece no chão de fábrica em indicadores de produção. Trabalho nela em todas as camadas, do hardware ao navegador.

## Fluxo de dados

1. **Máquina**: sinais de produção e dados de equipamentos industriais.
2. **Coletor**: firmware embarcado em ESP32 que lê os sinais e publica os dados.
3. **Mensageria**: os eventos trafegam por MQTT até os serviços da plataforma.
4. **Plataforma**: serviços em Node.js transformam os dados em indicadores e alimentam os dashboards e as telas do operador.

## O que eu desenvolvo

- **Firmware para ESP32** de coleta de dados, com protocolos industriais e atualização remota
- **APIs e serviços** em Node.js para indicadores de produção e eficiência (OEE)
- **Aplicações web e interfaces do operador** em React
- **Alertas e notificações** automáticas para a operação
- **Integrações** com equipamentos e sistemas do chão de fábrica
- **Recursos de IA** aplicados à plataforma

## Engenharia

Também contribuo com boas práticas de desenvolvimento: revisão de código, testes automatizados, CI/CD, Docker e observabilidade.

> Projeto proprietário: os detalhes de arquitetura e de clientes não são públicos.
