---
title: Sistema Supervisório para Máquinas
category: IoT Industrial
summary: Plataforma web que coleta dados do chão de fábrica e os transforma em dashboards de eficiência, produção e paradas de equipamentos industriais.
order: 2
tags: [Node.js, React, OPC UA, MQTT, HTTP, SQL]
cover: ../../assets/projects/supervisorioMock.png
coverNote: Recriação ilustrativa da interface, com dados fictícios. A captura original está na galeria.
coverAlt: Dashboard do supervisório com lista de máquinas, indicadores de OEE, disponibilidade, performance e qualidade, linha do tempo de 24 horas, horas por estado no mês e principais paradas.
gallery:
  - src: ../../assets/projects/smartMachine.png
    alt: "Versão original: Dashboard com linha do tempo de máquina mostrando períodos produzindo e parados, e gráfico mensal de horas por estado."
legacy: projeto2
---

Website desenvolvido do zero com **React** e **Node.js** para criar dashboards que possibilitam a análise de dados de eficiência e produção de equipamentos industriais.

## Como funciona

A coleta de dados do chão de fábrica é feita com **OPC UA**, **HTTP** e **MQTT**. Os dados são armazenados e depois analisados em dashboards disponíveis em uma página web, acessível de qualquer lugar.

## O que o dashboard mostra

- Linha do tempo de cada máquina, com períodos produzindo, parada e desconectada
- Indicadores de OEE, performance, produção e paradas
- Justificativas de parada, energia e consumo
- Histórico mensal de horas por estado
