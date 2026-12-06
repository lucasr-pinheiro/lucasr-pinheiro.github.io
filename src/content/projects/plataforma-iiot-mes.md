---
title: Plataforma IIoT/MES de Monitoramento Industrial
category: IoT Industrial · P&D
summary: Plataforma que desenvolvo de ponta a ponta no P&D da Infra Automação, do firmware que coleta dados na máquina às APIs, dashboards e interfaces do operador.
order: 1
tags: [ESP32, MQTT, Modbus, Node.js, React, MySQL, Docker, GitHub Actions]
cover: ../../assets/projects/plataformaIIoT.png
coverAlt: Diagrama do fluxo de dados da plataforma, da máquina ao coletor ESP32, passando pela mensageria MQTT, até a plataforma com OEE, produção, paradas, alertas, dashboards e IHM.
---

Uma plataforma de **IIoT/MES** para monitorar máquinas industriais em tempo real e transformar o que acontece no chão de fábrica em indicadores de produção. Trabalho nela em todas as camadas, do hardware ao navegador.

## Fluxo de dados

1. **Máquina**: sinais de produção por pulsos, medição de energia via Modbus e integração com CLPs.
2. **Coletor**: firmware em ESP32 que lê os sinais, aplica a lógica de produção e paradas e publica os dados.
3. **Mensageria**: os eventos trafegam por MQTT até os serviços da plataforma.
4. **Plataforma**: APIs em Node.js calculam OEE, produção, paradas e turnos, e alimentam os dashboards e as telas do operador.

## O que eu desenvolvo

- **Firmware ESP32 e ESP32-S3**: contagem por pulsos, Modbus RTU/RS485, trava de máquina, comandos remotos e atualização OTA, adaptado a diferentes tipos de máquina
- **APIs de OEE, produção e paradas** em Node.js e MySQL, com ordens de produção e integração com sistemas externos
- **Interface do operador (IHM)** em tempo real e aplicação web em React
- **Alertas industriais** com verificações automáticas e notificações por WhatsApp e pelo app
- **Integrações de chão de fábrica**: estação de pesagem e etiquetagem (RS232, ZPL), sensores via TCP e conferência de código de barras
- **Assistente de IA** integrado à plataforma

## Engenharia

Também ajudei a padronizar o processo de desenvolvimento: revisão por pull request, especificações e ADRs, testes automatizados (Vitest e Playwright), CI/CD com GitHub Actions, Docker e observabilidade com Grafana.

> Projeto proprietário: os detalhes de arquitetura e de clientes não são públicos.
