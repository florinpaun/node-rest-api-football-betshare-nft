# 🔐 generateHash.js - Workflow Guide

Guids to using the Football Bet Ticket Hash Calculator for creating cryptographically secure betting tickets.


## 🎯 Overview

The `generateHash.js` script generates a cryptographic hash that locks in your betting predictions without revealing them publicly. This enables:


## 🚀 Quick Start

Run the interactive calculator:

```bash
node calculateHash.js
```

Follow the prompts and the script will guide you through:
1. Entering your wallet address
2. Selecting number of games
3. Making predictions for each game
4. Setting a secret salt
5. Generating the hash

## 🔄 Complete Workflow

### Visual Workflow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     TICKET CREATION FLOW                    │
└─────────────────────────────────────────────────────────────┘

Run generateHash.js
    │
    ├──> Enter creator address (0x123...)
    ├──> Select number of games (3)
    ├──> Make predictions:
    │      Game 1: Home
    │      Game 2: Away
    │      Game 3: Draw
    ├──> Enter secret salt (password)
    │
    └──> 📊 HASH GENERATED: 0xabc123...

<img width="1073" height="764" alt="2025-11-05_14-56" src="https://github.com/user-attachments/assets/0d7cae8f-6e74-4d55-a3ab-2d0f3a3c360f" />


