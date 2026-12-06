---
title: IIoT/MES Industrial Monitoring Platform
category: Industrial IoT · R&D
summary: A platform I build end to end in the R&D team at Infra Automação, from the firmware that collects machine data to the APIs, dashboards and operator interfaces.
order: 1
tags: [ESP32, MQTT, Node.js, React, SQL, Docker]
cover: ../../assets/projects/plataformaIIoT.png
coverAlt: Diagram of the platform's data flow, from the machine to the ESP32 collector, through MQTT messaging, to the platform with OEE, production, efficiency, alerts, dashboards and HMI.
---

An **IIoT/MES** platform that monitors industrial machines in real time and turns what happens on the shop floor into production metrics. I work on every layer, from hardware to the browser.

## Data flow

1. **Machine**: production signals and data from industrial equipment.
2. **Collector**: embedded ESP32 firmware that reads the signals and publishes the data.
3. **Messaging**: events travel over MQTT to the platform's services.
4. **Platform**: Node.js services turn the data into metrics and feed the dashboards and operator screens.

## What I build

- **ESP32 firmware** for data collection, with industrial protocols and remote updates
- **APIs and services** in Node.js for production and efficiency (OEE) metrics
- **Web applications and operator interfaces** in React
- **Automated alerts and notifications** for operations
- **Integrations** with shop-floor equipment and systems
- **AI features** applied to the platform

## Engineering

I also contribute to development best practices: code review, automated tests, CI/CD, Docker and observability.

> Proprietary project: architecture and customer details are not public.
