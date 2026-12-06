---
title: Process Control over Web and MQTT
category: IoT / Embedded
summary: Software that sends commands to a microcontroller from the browser or over MQTT, with a custom circuit board that drives the motors of each process step.
order: 4
tags: [Python, ESP8266, MQTT, PCB, Proteus]
cover: ../../assets/projects/processoMock.png
coverNote: Interface with sample data.
coverAlt: Control page served by the ESP8266 with the production order, quantity, machine state, six relay-driven steps, commands and MQTT messages.
gallery:
  - src: ../../assets/projects/pcb.png
    alt: 3D model of the circuit board with an ESP8266, a microcontroller and six relays with terminals.
---

Development of **Python** software that can send commands to a microcontroller directly from the browser or over **MQTT**.

## Hardware

I designed a **PCB** with an **ESP8266** microcontroller and relays. The ESP8266 talks to the MQTT broker and serves a web page; the relays send the electrical commands to the motors of each process step.

## Interface

The control page shows the production order, product type, planned quantity, machine state and production steps.
