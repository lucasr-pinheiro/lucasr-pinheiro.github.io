---
title: Machine Supervisory System
category: Industrial IoT
summary: Web platform that collects shop-floor data and turns it into efficiency, production and downtime dashboards for industrial equipment.
order: 2
tags: [Node.js, React, OPC UA, MQTT, HTTP, SQL]
cover: ../../assets/projects/supervisorioMock.png
coverNote: Interface with sample data.
coverAlt: Supervisory dashboard with a machine list, OEE, availability, performance and quality indicators, a 24-hour timeline, monthly hours per state and top downtime reasons.
---

Website built from scratch with **React** and **Node.js** to create dashboards for analyzing the efficiency and production data of industrial equipment.

## How it works

Shop-floor data is collected over **OPC UA**, **HTTP** and **MQTT**. The data is stored and then analyzed in dashboards available on a web page, accessible from anywhere.

## What the dashboard shows

- A timeline for each machine, with producing, stopped and disconnected periods
- OEE, performance, production and downtime indicators
- Downtime reasons, energy and consumption
- Monthly history of hours per state
