---
title: Controle de Processo via Web e MQTT
category: IoT / Embarcados
summary: Software que envia comandos para um microcontrolador pelo navegador ou via MQTT, com placa de circuito própria para acionar os motores de cada etapa.
order: 4
tags: [Python, ESP8266, MQTT, PCB, Proteus]
cover: ../../assets/projects/webPageESP.png
coverAlt: Página web de controle do processo com número da OP, estado da máquina e etapas da produção.
gallery:
  - src: ../../assets/projects/pcb.png
    alt: Modelo 3D da placa de circuito com ESP8266, microcontrolador e seis relés com bornes.
legacy: projeto4
---

Desenvolvimento de um software em **Python** capaz de enviar comandos para um microcontrolador pelo próprio navegador ou via **MQTT**.

## Hardware

Foi desenvolvida uma **PCB** que engloba um microcontrolador **ESP8266** e relés. O ESP8266 faz a comunicação com o broker MQTT e serve uma página web; os relés enviam os comandos elétricos para os motores de cada etapa do processo.

## Interface

A página de controle mostra a ordem de produção, o tipo de produto, a quantidade prevista, o estado da máquina e as etapas da produção.
